package com.lbtrainer.progress.interfaces;

import com.lbtrainer.progress.application.dto.FormAnalysisRequest;
import com.lbtrainer.progress.application.dto.FormAnalysisResponse;
import com.lbtrainer.progress.application.port.inbound.AnalyzeFormUseCase;
import com.lbtrainer.shared.dto.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import java.util.UUID;

@RestController
@RequestMapping("/progress")
@RequiredArgsConstructor
public class FormAnalysisController {

    private final AnalyzeFormUseCase analyzeFormUseCase;

    @PostMapping(value = "/form-analysis", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<FormAnalysisResponse>> analyzeForm(
            @RequestParam UUID exerciseId,
            @RequestParam(required = false) UUID clientId,
            @RequestParam(required = false) String notes,
            @RequestPart(required = false) MultipartFile image) {
        FormAnalysisRequest request = new FormAnalysisRequest(exerciseId, clientId, notes);
        FormAnalysisResponse response = analyzeFormUseCase.execute(request, image);
        return ResponseEntity.ok(ApiResponse.of(response, "Form analysis completed"));
    }
}
