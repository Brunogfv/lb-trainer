package com.lbtrainer.billing.interfaces;

import com.lbtrainer.billing.application.dto.PaymentRequest;
import com.lbtrainer.billing.application.dto.PaymentResponse;
import com.lbtrainer.billing.application.port.inbound.GetPaymentUseCase;
import com.lbtrainer.billing.application.port.inbound.ListPaymentsUseCase;
import com.lbtrainer.billing.application.port.inbound.MarkPaymentAsPaidUseCase;
import com.lbtrainer.billing.application.port.inbound.RegisterPaymentUseCase;
import com.lbtrainer.billing.domain.PaymentStatus;
import com.lbtrainer.shared.dto.ApiResponse;
import com.lbtrainer.shared.dto.PagedResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
import java.util.UUID;

@RestController
@RequestMapping("/payments")
@RequiredArgsConstructor
public class PaymentController {

    private final RegisterPaymentUseCase registerPaymentUseCase;
    private final ListPaymentsUseCase listPaymentsUseCase;
    private final GetPaymentUseCase getPaymentUseCase;
    private final MarkPaymentAsPaidUseCase markPaymentAsPaidUseCase;

    @PostMapping
    public ResponseEntity<ApiResponse<PaymentResponse>> register(@Valid @RequestBody PaymentRequest request) {
        PaymentResponse response = registerPaymentUseCase.execute(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.of(response, "Payment registered successfully"));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<PaymentResponse>>> list(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) PaymentStatus status,
            @RequestParam(required = false) UUID clientId) {
        PagedResponse<PaymentResponse> response = listPaymentsUseCase.execute(page, size, status, clientId);
        return ResponseEntity.ok(ApiResponse.of(response));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<PaymentResponse>> getById(@PathVariable UUID id) {
        PaymentResponse response = getPaymentUseCase.execute(id);
        return ResponseEntity.ok(ApiResponse.of(response));
    }

    @PutMapping("/{id}/pay")
    public ResponseEntity<ApiResponse<PaymentResponse>> markAsPaid(@PathVariable UUID id,
                                                                    @RequestParam(required = false) LocalDate paidDate) {
        PaymentResponse response = markPaymentAsPaidUseCase.execute(id, paidDate);
        return ResponseEntity.ok(ApiResponse.of(response, "Payment marked as paid"));
    }
}
