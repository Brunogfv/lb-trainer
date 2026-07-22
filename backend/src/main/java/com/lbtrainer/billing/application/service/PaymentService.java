package com.lbtrainer.billing.application.service;

import com.lbtrainer.auth.application.port.outbound.PersonalTrainerRepository;
import com.lbtrainer.auth.domain.PersonalTrainer;
import com.lbtrainer.billing.application.dto.PaymentRequest;
import com.lbtrainer.billing.application.dto.PaymentResponse;
import com.lbtrainer.billing.application.port.inbound.GetPaymentUseCase;
import com.lbtrainer.billing.application.port.inbound.ListPaymentsUseCase;
import com.lbtrainer.billing.application.port.inbound.MarkPaymentAsPaidUseCase;
import com.lbtrainer.billing.application.port.inbound.RegisterPaymentUseCase;
import com.lbtrainer.billing.application.port.outbound.PaymentRepository;
import com.lbtrainer.billing.domain.Payment;
import com.lbtrainer.billing.domain.PaymentStatus;
import com.lbtrainer.billing.infrastructure.persistence.PaymentMapper;
import com.lbtrainer.shared.dto.PagedResponse;
import com.lbtrainer.shared.exception.ResourceNotFoundException;
import com.lbtrainer.shared.util.SecurityUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PaymentService implements RegisterPaymentUseCase, ListPaymentsUseCase,
        GetPaymentUseCase, MarkPaymentAsPaidUseCase {

    private final PaymentRepository paymentRepository;
    private final PaymentMapper paymentMapper;
    private final PersonalTrainerRepository personalTrainerRepository;

    @Override
    public PaymentResponse execute(PaymentRequest request) {
        UUID currentUserId = SecurityUtils.getCurrentUserId();
        PersonalTrainer trainer = personalTrainerRepository.findByUserId(currentUserId)
                .orElseThrow(() -> new ResourceNotFoundException("PersonalTrainer", "userId", currentUserId));
        UUID trainerId = trainer.getId();

        Payment payment = paymentMapper.toEntity(request);
        payment.setTrainerId(trainerId);
        payment.setStatus(PaymentStatus.PENDING);

        payment = paymentRepository.save(payment);

        return paymentMapper.toResponse(payment);
    }

    @Override
    public PagedResponse<PaymentResponse> execute(int page, int size, PaymentStatus status, UUID clientId) {
        UUID currentUserId = SecurityUtils.getCurrentUserId();
        PersonalTrainer trainer = personalTrainerRepository.findByUserId(currentUserId)
                .orElseThrow(() -> new ResourceNotFoundException("PersonalTrainer", "userId", currentUserId));
        UUID trainerId = trainer.getId();

        PageRequest pageRequest = PageRequest.of(page, size);
        Page<Payment> paymentPage;

        if (status != null && clientId != null) {
            paymentPage = paymentRepository.findByTrainerIdAndStatusAndClientId(trainerId, status, clientId, pageRequest);
        } else if (status != null) {
            paymentPage = paymentRepository.findByTrainerIdAndStatus(trainerId, status, pageRequest);
        } else if (clientId != null) {
            paymentPage = paymentRepository.findByTrainerIdAndClientId(trainerId, clientId, pageRequest);
        } else {
            paymentPage = paymentRepository.findByTrainerId(trainerId, pageRequest);
        }

        var content = paymentPage.getContent().stream()
                .map(paymentMapper::toResponse)
                .toList();

        return PagedResponse.<PaymentResponse>builder()
                .content(content)
                .page(paymentPage.getNumber())
                .size(paymentPage.getSize())
                .totalElements(paymentPage.getTotalElements())
                .totalPages(paymentPage.getTotalPages())
                .first(paymentPage.isFirst())
                .last(paymentPage.isLast())
                .build();
    }

    @Override
    @Transactional(readOnly = true)
    public PaymentResponse execute(UUID id) {
        Payment payment = paymentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Payment", "id", id));
        return paymentMapper.toResponse(payment);
    }

    @Override
    @Transactional
    public PaymentResponse execute(UUID id, LocalDate paidDate) {
        Payment payment = paymentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Payment", "id", id));

        payment.setStatus(PaymentStatus.PAID);
        payment.setPaidDate(paidDate != null ? paidDate : LocalDate.now());

        payment = paymentRepository.save(payment);
        return paymentMapper.toResponse(payment);
    }
}
