package com.lbtrainer.progress.interfaces;

import com.lbtrainer.progress.application.dto.ProgressAnalysisResponse;
import com.lbtrainer.progress.application.dto.ProgressRequest;
import com.lbtrainer.progress.application.dto.ProgressResponse;
import com.lbtrainer.progress.application.port.inbound.AnalyzeProgressUseCase;
import com.lbtrainer.progress.application.port.inbound.GetProgressTimelineUseCase;
import com.lbtrainer.progress.application.port.inbound.LogProgressUseCase;
import com.lbtrainer.shared.dto.ApiResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/progress")
@RequiredArgsConstructor
public class ProgressController {

    private final LogProgressUseCase logProgressUseCase;
    private final GetProgressTimelineUseCase getProgressTimelineUseCase;
    private final AnalyzeProgressUseCase analyzeProgressUseCase;

    @PostMapping
    public ResponseEntity<ApiResponse<ProgressResponse>> logProgress(@Valid @RequestBody ProgressRequest request) {
        ProgressResponse response = logProgressUseCase.execute(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.of(response, "Progress logged successfully"));
    }

    @GetMapping("/{clientId}/analysis")
    public ResponseEntity<ApiResponse<ProgressAnalysisResponse>> analyze(@PathVariable UUID clientId) {
        ProgressAnalysisResponse response = analyzeProgressUseCase.execute(clientId);
        return ResponseEntity.ok(ApiResponse.of(response));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<ProgressResponse>>> getTimeline(
            @RequestParam UUID clientId,
            @RequestParam(required = false) LocalDate startDate,
            @RequestParam(required = false) LocalDate endDate) {
        List<ProgressResponse> response = getProgressTimelineUseCase.execute(clientId, startDate, endDate);
        return ResponseEntity.ok(ApiResponse.of(response));
    }
}
