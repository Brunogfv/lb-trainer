package com.lbtrainer.workout.interfaces;

import com.lbtrainer.shared.dto.ApiResponse;
import com.lbtrainer.workout.application.dto.SessionRequest;
import com.lbtrainer.workout.application.dto.SessionResponse;
import com.lbtrainer.workout.application.dto.SetLogRequest;
import com.lbtrainer.workout.application.dto.SetResponse;
import com.lbtrainer.workout.application.port.inbound.CompleteSessionUseCase;
import com.lbtrainer.workout.application.port.inbound.GetSessionUseCase;
import com.lbtrainer.workout.application.port.inbound.LogExerciseSetUseCase;
import com.lbtrainer.workout.application.port.inbound.StartWorkoutSessionUseCase;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/workout-sessions")
@RequiredArgsConstructor
public class WorkoutSessionController {

    private final StartWorkoutSessionUseCase startWorkoutSessionUseCase;
    private final LogExerciseSetUseCase logExerciseSetUseCase;
    private final CompleteSessionUseCase completeSessionUseCase;
    private final GetSessionUseCase getSessionUseCase;

    @PostMapping
    public ResponseEntity<ApiResponse<SessionResponse>> start(@Valid @RequestBody SessionRequest request) {
        SessionResponse response = startWorkoutSessionUseCase.execute(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.of(response, "Session started successfully"));
    }

    @PostMapping("/{id}/sets")
    public ResponseEntity<ApiResponse<SetResponse>> logSet(@PathVariable UUID id, @Valid @RequestBody SetLogRequest request) {
        SetResponse response = logExerciseSetUseCase.logSet(id, request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.of(response, "Set logged successfully"));
    }

    @PostMapping("/{id}/complete")
    public ResponseEntity<ApiResponse<SessionResponse>> complete(@PathVariable UUID id) {
        SessionResponse response = completeSessionUseCase.complete(id);
        return ResponseEntity.ok(ApiResponse.of(response, "Session completed successfully"));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<SessionResponse>> getById(@PathVariable UUID id) {
        SessionResponse response = getSessionUseCase.getById(id);
        return ResponseEntity.ok(ApiResponse.of(response));
    }
}
