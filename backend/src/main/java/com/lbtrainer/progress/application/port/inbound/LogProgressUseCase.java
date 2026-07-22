package com.lbtrainer.progress.application.port.inbound;

import com.lbtrainer.progress.application.dto.ProgressRequest;
import com.lbtrainer.progress.application.dto.ProgressResponse;

public interface LogProgressUseCase {

    ProgressResponse execute(ProgressRequest request);
}
