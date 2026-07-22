package com.lbtrainer.billing.infrastructure.persistence;

import com.lbtrainer.billing.application.dto.PaymentRequest;
import com.lbtrainer.billing.application.dto.PaymentResponse;
import com.lbtrainer.billing.domain.Payment;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface PaymentMapper {

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "trainerId", ignore = true)
    @Mapping(target = "paidDate", ignore = true)
    @Mapping(target = "status", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    Payment toEntity(PaymentRequest request);

    @Mapping(target = "clientName", ignore = true)
    PaymentResponse toResponse(Payment payment);
}
