package com.lbtrainer.progress.application.port.inbound;

import com.lbtrainer.progress.application.dto.ProgressAnalysisResponse;

import java.util.UUID;

public interface AnalyzeProgressUseCase {
    ProgressAnalysisResponse execute(UUID clientId);
}
