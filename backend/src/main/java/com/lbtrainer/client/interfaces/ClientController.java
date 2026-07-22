package com.lbtrainer.client.interfaces;

import com.lbtrainer.client.application.dto.ClientRequest;
import com.lbtrainer.client.application.dto.ClientResponse;
import com.lbtrainer.client.application.dto.ClientSummaryResponse;
import com.lbtrainer.client.application.port.inbound.CreateClientUseCase;
import com.lbtrainer.client.application.port.inbound.GetClientUseCase;
import com.lbtrainer.client.application.port.inbound.ListClientUseCase;
import com.lbtrainer.client.application.port.inbound.UpdateClientUseCase;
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

import java.util.UUID;

@RestController
@RequestMapping("/clients")
@RequiredArgsConstructor
public class ClientController {

    private final CreateClientUseCase createClientUseCase;
    private final UpdateClientUseCase updateClientUseCase;
    private final GetClientUseCase getClientUseCase;
    private final ListClientUseCase listClientUseCase;

    @PostMapping
    public ResponseEntity<ApiResponse<ClientResponse>> create(@Valid @RequestBody ClientRequest request) {
        ClientResponse response = createClientUseCase.execute(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.of(response, "Client created successfully"));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<ClientSummaryResponse>>> list(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String search) {
        PagedResponse<ClientSummaryResponse> response = listClientUseCase.execute(page, size, search);
        return ResponseEntity.ok(ApiResponse.of(response));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<ClientResponse>> getById(@PathVariable UUID id) {
        ClientResponse response = getClientUseCase.execute(id);
        return ResponseEntity.ok(ApiResponse.of(response));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<ClientResponse>> update(@PathVariable UUID id,
                                                              @Valid @RequestBody ClientRequest request) {
        ClientResponse response = updateClientUseCase.execute(id, request);
        return ResponseEntity.ok(ApiResponse.of(response, "Client updated successfully"));
    }
}
