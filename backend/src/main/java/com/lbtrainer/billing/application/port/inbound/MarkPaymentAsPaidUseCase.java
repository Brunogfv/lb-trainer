package com.lbtrainer.billing.application.port.inbound;

import com.lbtrainer.billing.application.dto.PaymentResponse;

import java.time.LocalDate;
import java.util.UUID;

public interface MarkPaymentAsPaidUseCase {

    PaymentResponse execute(UUID id, LocalDate paidDate);
}
