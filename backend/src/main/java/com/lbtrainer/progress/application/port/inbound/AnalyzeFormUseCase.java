package com.lbtrainer.progress.application.port.inbound;

import com.lbtrainer.progress.application.dto.FormAnalysisRequest;
import com.lbtrainer.progress.application.dto.FormAnalysisResponse;
import org.springframework.web.multipart.MultipartFile;

public interface AnalyzeFormUseCase {
    FormAnalysisResponse execute(FormAnalysisRequest request, MultipartFile image);
}
