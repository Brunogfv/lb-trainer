package com.lbtrainer.billing.infrastructure.persistence;

import com.lbtrainer.billing.application.port.outbound.PaymentRepository;
import com.lbtrainer.billing.domain.Payment;
import com.lbtrainer.billing.domain.PaymentStatus;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Component
@RequiredArgsConstructor
public class SpringPaymentRepository implements PaymentRepository {

    private final PaymentJpaRepository jpaRepository;

    @Override
    public Optional<Payment> findById(UUID id) {
        return jpaRepository.findById(id);
    }

    @Override
    public Payment save(Payment payment) {
        return jpaRepository.save(payment);
    }

    @Override
    public Page<Payment> findByTrainerId(UUID trainerId, Pageable pageable) {
        return jpaRepository.findByTrainerId(trainerId, pageable);
    }

    @Override
    public Page<Payment> findByTrainerIdAndStatus(UUID trainerId, PaymentStatus status, Pageable pageable) {
        return jpaRepository.findByTrainerIdAndStatus(trainerId, status, pageable);
    }

    @Override
    public Page<Payment> findByTrainerIdAndClientId(UUID trainerId, UUID clientId, Pageable pageable) {
        return jpaRepository.findByTrainerIdAndClientId(trainerId, clientId, pageable);
    }

    @Override
    public Page<Payment> findByTrainerIdAndStatusAndClientId(UUID trainerId, PaymentStatus status, UUID clientId, Pageable pageable) {
        return jpaRepository.findByTrainerIdAndStatusAndClientId(trainerId, status, clientId, pageable);
    }

    @Override
    public List<Payment> findByClientId(UUID clientId) {
        return jpaRepository.findByClientId(clientId);
    }

    @Override
    public long countByTrainerIdAndStatus(UUID trainerId, PaymentStatus status) {
        return jpaRepository.countByTrainerIdAndStatus(trainerId, status);
    }
}
