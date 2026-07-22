package com.lbtrainer.client.application.port.inbound;

import com.lbtrainer.client.application.dto.ClientResponse;

import java.util.UUID;

public interface GetClientUseCase {
    ClientResponse execute(UUID id);
}
