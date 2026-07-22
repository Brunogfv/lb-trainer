package com.lbtrainer.billing.application.dto;

import com.lbtrainer.billing.domain.PaymentMethod;
import com.lbtrainer.billing.domain.PaymentStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PaymentResponse {

    private UUID id;
    private UUID clientId;
    private UUID trainerId;
    private String clientName;
    private BigDecimal amount;
    private LocalDate dueDate;
    private LocalDate paidDate;
    private PaymentStatus status;
    private PaymentMethod paymentMethod;
    private String description;
    private Instant createdAt;
    private Instant updatedAt;
}
