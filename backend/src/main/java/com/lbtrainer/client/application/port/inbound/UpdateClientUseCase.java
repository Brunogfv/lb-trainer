package com.lbtrainer.client.application.port.inbound;

import com.lbtrainer.client.application.dto.ClientRequest;
import com.lbtrainer.client.application.dto.ClientResponse;

import java.util.UUID;

public interface UpdateClientUseCase {
    ClientResponse execute(UUID id, ClientRequest request);
}
