package com.lbtrainer.client.application.port.inbound;

import com.lbtrainer.client.application.dto.ClientRequest;
import com.lbtrainer.client.application.dto.ClientResponse;

public interface CreateClientUseCase {
    ClientResponse execute(ClientRequest request);
}
