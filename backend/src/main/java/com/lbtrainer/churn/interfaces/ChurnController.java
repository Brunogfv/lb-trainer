package com.lbtrainer.churn.interfaces;

import com.lbtrainer.churn.application.dto.ChurnAnalysisResponse;
import com.lbtrainer.churn.application.service.ChurnPredictionService;
import com.lbtrainer.shared.dto.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/clients")
@RequiredArgsConstructor
public class ChurnController {

    private final ChurnPredictionService churnPredictionService;

    @GetMapping("/{clientId}/churn-analysis")
    public ResponseEntity<ApiResponse<ChurnAnalysisResponse>> analyzeChurn(@PathVariable UUID clientId) {
        ChurnAnalysisResponse response = churnPredictionService.analyze(clientId);
        return ResponseEntity.ok(ApiResponse.of(response, "Churn analysis completed"));
    }
}
