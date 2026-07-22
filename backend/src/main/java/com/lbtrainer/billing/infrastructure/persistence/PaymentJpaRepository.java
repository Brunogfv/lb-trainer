package com.lbtrainer.billing.infrastructure.persistence;

import com.lbtrainer.billing.domain.Payment;
import com.lbtrainer.billing.domain.PaymentStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface PaymentJpaRepository extends JpaRepository<Payment, UUID> {

    Page<Payment> findByTrainerId(UUID trainerId, Pageable pageable);

    Page<Payment> findByTrainerIdAndStatus(UUID trainerId, PaymentStatus status, Pageable pageable);

    Page<Payment> findByTrainerIdAndClientId(UUID trainerId, UUID clientId, Pageable pageable);

    Page<Payment> findByTrainerIdAndStatusAndClientId(UUID trainerId, PaymentStatus status, UUID clientId, Pageable pageable);

    List<Payment> findByClientId(UUID clientId);

    long countByTrainerIdAndStatus(UUID trainerId, PaymentStatus status);
}
