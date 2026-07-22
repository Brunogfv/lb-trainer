package com.lbtrainer.billing.application.service;

import com.lbtrainer.auth.application.port.outbound.PersonalTrainerRepository;
import com.lbtrainer.auth.domain.PersonalTrainer;
import com.lbtrainer.billing.application.dto.PaymentRequest;
import com.lbtrainer.billing.application.dto.PaymentResponse;
import com.lbtrainer.billing.application.port.outbound.PaymentRepository;
import com.lbtrainer.billing.domain.Payment;
import com.lbtrainer.billing.domain.PaymentMethod;
import com.lbtrainer.billing.domain.PaymentStatus;
import com.lbtrainer.billing.infrastructure.persistence.PaymentMapper;
import com.lbtrainer.shared.dto.PagedResponse;
import com.lbtrainer.shared.exception.ResourceNotFoundException;
import com.lbtrainer.shared.util.SecurityUtils;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.MockedStatic;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class PaymentServiceTest {

    @Mock
    private PaymentRepository paymentRepository;
    @Mock
    private PaymentMapper paymentMapper;
    @Mock
    private PersonalTrainerRepository personalTrainerRepository;

    private PaymentService service;

    @BeforeEach
    void setUp() {
        service = new PaymentService(paymentRepository, paymentMapper, personalTrainerRepository);
    }

    @Test
    void shouldRegisterPayment() {
        var trainerId = UUID.randomUUID();
        var clientId = UUID.randomUUID();
        var request = new PaymentRequest(clientId, BigDecimal.valueOf(150), LocalDate.now(), PaymentMethod.PIX, null);
        var entity = new Payment();
        var saved = createPayment(UUID.randomUUID(), trainerId, clientId);
        var response = createResponse(saved.getId(), trainerId, clientId);

        var trainer = new PersonalTrainer();
        trainer.setId(trainerId);
        when(personalTrainerRepository.findByUserId(any())).thenReturn(Optional.of(trainer));

        when(paymentMapper.toEntity(request)).thenReturn(entity);
        when(paymentRepository.save(entity)).thenReturn(saved);
        when(paymentMapper.toResponse(saved)).thenReturn(response);

        try (var securityUtils = mockStatic(SecurityUtils.class)) {
            securityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(trainerId);

            var result = service.execute(request);

            assertThat(result.getStatus()).isEqualTo(PaymentStatus.PAID);
            assertThat(result.getTrainerId()).isEqualTo(trainerId);
        }
    }

    @Test
    void shouldGetPaymentById() {
        var id = UUID.randomUUID();
        var payment = createPayment(id, UUID.randomUUID(), UUID.randomUUID());
        var response = createResponse(id, payment.getTrainerId(), payment.getClientId());

        when(paymentRepository.findById(id)).thenReturn(java.util.Optional.of(payment));
        when(paymentMapper.toResponse(payment)).thenReturn(response);

        var result = service.execute(id);

        assertThat(result.getId()).isEqualTo(id);
    }

    @Test
    void shouldThrowWhenPaymentNotFound() {
        var id = UUID.randomUUID();
        when(paymentRepository.findById(id)).thenReturn(java.util.Optional.empty());

        assertThatThrownBy(() -> service.execute(id))
                .isInstanceOf(ResourceNotFoundException.class)
                .hasMessageContaining("Payment");
    }

    @Test
    void shouldMarkPaymentAsPaid() {
        var id = UUID.randomUUID();
        var payment = createPayment(id, UUID.randomUUID(), UUID.randomUUID());
        payment.setStatus(PaymentStatus.PENDING);
        var response = createResponse(id, payment.getTrainerId(), payment.getClientId());
        response.setStatus(PaymentStatus.PAID);

        when(paymentRepository.findById(id)).thenReturn(java.util.Optional.of(payment));
        when(paymentRepository.save(payment)).thenReturn(payment);
        when(paymentMapper.toResponse(payment)).thenReturn(response);

        var result = service.execute(id, LocalDate.now());

        assertThat(result.getStatus()).isEqualTo(PaymentStatus.PAID);
        assertThat(payment.getPaidDate()).isNotNull();
    }

    @Test
    void shouldThrowWhenMarkingNonExistentPaymentAsPaid() {
        var id = UUID.randomUUID();
        when(paymentRepository.findById(id)).thenReturn(java.util.Optional.empty());

        assertThatThrownBy(() -> service.execute(id, LocalDate.now()))
                .isInstanceOf(ResourceNotFoundException.class)
                .hasMessageContaining("Payment");
    }

    @Test
    void shouldListPayments() {
        var trainerId = UUID.randomUUID();
        var payment = createPayment(UUID.randomUUID(), trainerId, UUID.randomUUID());
        var page = new PageImpl<>(List.of(payment));

        var trainer = new PersonalTrainer();
        trainer.setId(trainerId);
        when(personalTrainerRepository.findByUserId(any())).thenReturn(Optional.of(trainer));

        when(paymentRepository.findByTrainerId(trainerId, PageRequest.of(0, 10))).thenReturn(page);
        when(paymentMapper.toResponse(payment)).thenReturn(createResponse(payment.getId(), trainerId, payment.getClientId()));

        try (var securityUtils = mockStatic(SecurityUtils.class)) {
            securityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(trainerId);

            PagedResponse<PaymentResponse> result = service.execute(0, 10, null, null);

            assertThat(result.getContent()).hasSize(1);
        }
    }

    private Payment createPayment(UUID id, UUID trainerId, UUID clientId) {
        var p = new Payment();
        p.setId(id);
        p.setTrainerId(trainerId);
        p.setClientId(clientId);
        p.setAmount(BigDecimal.valueOf(150));
        p.setDueDate(LocalDate.now());
        p.setStatus(PaymentStatus.PAID);
        p.setPaymentMethod(PaymentMethod.PIX);
        p.setCreatedAt(Instant.now());
        p.setUpdatedAt(Instant.now());
        return p;
    }

    private PaymentResponse createResponse(UUID id, UUID trainerId, UUID clientId) {
        var r = new PaymentResponse();
        r.setId(id);
        r.setTrainerId(trainerId);
        r.setClientId(clientId);
        r.setAmount(BigDecimal.valueOf(150));
        r.setStatus(PaymentStatus.PAID);
        r.setPaymentMethod(PaymentMethod.PIX);
        return r;
    }
}
