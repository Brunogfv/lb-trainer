package com.lbtrainer.billing.application.port.inbound;

import com.lbtrainer.billing.application.dto.PaymentRequest;
import com.lbtrainer.billing.application.dto.PaymentResponse;

public interface RegisterPaymentUseCase {

    PaymentResponse execute(PaymentRequest request);
}
