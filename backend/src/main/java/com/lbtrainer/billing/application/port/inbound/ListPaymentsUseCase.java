package com.lbtrainer.billing.application.port.inbound;

import com.lbtrainer.billing.application.dto.PaymentResponse;
import com.lbtrainer.billing.domain.PaymentStatus;
import com.lbtrainer.shared.dto.PagedResponse;

import java.util.UUID;

public interface ListPaymentsUseCase {

    PagedResponse<PaymentResponse> execute(int page, int size, PaymentStatus status, UUID clientId);
}
