package com.lbtrainer.billing.application.port.inbound;

import com.lbtrainer.billing.application.dto.PaymentResponse;

import java.util.UUID;

public interface GetPaymentUseCase {

    PaymentResponse execute(UUID id);
}
