package com.lbtrainer.exercise.interfaces;

import com.lbtrainer.exercise.application.dto.ExerciseRequest;
import com.lbtrainer.exercise.application.dto.ExerciseResponse;
import com.lbtrainer.exercise.application.port.inbound.CreateExerciseUseCase;
import com.lbtrainer.exercise.application.port.inbound.DeleteExerciseUseCase;
import com.lbtrainer.exercise.application.port.inbound.GetExerciseUseCase;
import com.lbtrainer.exercise.application.port.inbound.ListExerciseUseCase;
import com.lbtrainer.exercise.application.port.inbound.UpdateExerciseUseCase;
import com.lbtrainer.exercise.domain.DifficultyLevel;
import com.lbtrainer.exercise.domain.Equipment;
import com.lbtrainer.exercise.domain.MuscleGroup;
import com.lbtrainer.shared.dto.ApiResponse;
import com.lbtrainer.shared.dto.PagedResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/exercises")
@RequiredArgsConstructor
public class ExerciseController {

    private final CreateExerciseUseCase createExerciseUseCase;
    private final UpdateExerciseUseCase updateExerciseUseCase;
    private final ListExerciseUseCase listExerciseUseCase;
    private final GetExerciseUseCase getExerciseUseCase;
    private final DeleteExerciseUseCase deleteExerciseUseCase;

    @PostMapping
    public ResponseEntity<ApiResponse<ExerciseResponse>> create(@Valid @RequestBody ExerciseRequest request) {
        ExerciseResponse response = createExerciseUseCase.execute(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.of(response, "Exercise created successfully"));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<ExerciseResponse>>> list(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) MuscleGroup muscleGroup,
            @RequestParam(required = false) Equipment equipment,
            @RequestParam(required = false) DifficultyLevel difficulty) {
        PagedResponse<ExerciseResponse> response = listExerciseUseCase.execute(page, size, muscleGroup, equipment, difficulty);
        return ResponseEntity.ok(ApiResponse.of(response));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<ExerciseResponse>> getById(@PathVariable UUID id) {
        ExerciseResponse response = getExerciseUseCase.getById(id);
        return ResponseEntity.ok(ApiResponse.of(response));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<ExerciseResponse>> update(@PathVariable UUID id,
                                                                @Valid @RequestBody ExerciseRequest request) {
        ExerciseResponse response = updateExerciseUseCase.execute(id, request);
        return ResponseEntity.ok(ApiResponse.of(response, "Exercise updated successfully"));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable UUID id) {
        deleteExerciseUseCase.deleteById(id);
        return ResponseEntity.ok(ApiResponse.of(null, "Exercise deleted successfully"));
    }
}
