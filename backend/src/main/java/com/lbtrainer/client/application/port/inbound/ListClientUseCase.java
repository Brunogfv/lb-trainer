package com.lbtrainer.client.application.port.inbound;

import com.lbtrainer.client.application.dto.ClientSummaryResponse;
import com.lbtrainer.shared.dto.PagedResponse;

public interface ListClientUseCase {
    PagedResponse<ClientSummaryResponse> execute(int page, int size, String search);
}
