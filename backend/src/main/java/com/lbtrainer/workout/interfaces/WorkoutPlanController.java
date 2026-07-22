package com.lbtrainer.workout.interfaces;

import com.lbtrainer.shared.dto.ApiResponse;
import com.lbtrainer.shared.dto.PagedResponse;
import com.lbtrainer.workout.application.dto.GeneratePlanRequest;
import com.lbtrainer.workout.application.dto.GeneratePlanResponse;
import com.lbtrainer.workout.application.dto.WorkoutPlanRequest;
import com.lbtrainer.workout.application.dto.WorkoutPlanResponse;
import com.lbtrainer.workout.application.port.inbound.AssignPlanToClientUseCase;
import com.lbtrainer.workout.application.port.inbound.CreateWorkoutPlanUseCase;
import com.lbtrainer.workout.application.port.inbound.GeneratePlanUseCase;
import com.lbtrainer.workout.application.port.inbound.GetWorkoutPlanUseCase;
import com.lbtrainer.workout.application.port.inbound.ListWorkoutPlanUseCase;
import com.lbtrainer.workout.domain.PlanStatus;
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

import java.util.UUID;

@RestController
@RequestMapping("/workout-plans")
@RequiredArgsConstructor
public class WorkoutPlanController {

    private final CreateWorkoutPlanUseCase createWorkoutPlanUseCase;
    private final AssignPlanToClientUseCase assignPlanToClientUseCase;
    private final GetWorkoutPlanUseCase getWorkoutPlanUseCase;
    private final ListWorkoutPlanUseCase listWorkoutPlanUseCase;
    private final GeneratePlanUseCase generatePlanUseCase;

    @PostMapping("/generate")
    public ResponseEntity<ApiResponse<GeneratePlanResponse>> generate(@Valid @RequestBody GeneratePlanRequest request) {
        GeneratePlanResponse response = generatePlanUseCase.execute(request);
        return ResponseEntity.ok(ApiResponse.of(response, "Workout plan generated successfully"));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<WorkoutPlanResponse>> create(@Valid @RequestBody WorkoutPlanRequest request) {
        WorkoutPlanResponse response = createWorkoutPlanUseCase.execute(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.of(response, "Workout plan created successfully"));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<WorkoutPlanResponse>>> list(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String search,
            @RequestParam(required = false) PlanStatus status,
            @RequestParam(required = false) UUID clientId) {
        PagedResponse<WorkoutPlanResponse> response = listWorkoutPlanUseCase.execute(page, size, search, status, clientId);
        return ResponseEntity.ok(ApiResponse.of(response));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<WorkoutPlanResponse>> getById(@PathVariable UUID id) {
        WorkoutPlanResponse response = getWorkoutPlanUseCase.execute(id);
        return ResponseEntity.ok(ApiResponse.of(response));
    }

    @PostMapping("/{id}/assign/{clientId}")
    public ResponseEntity<ApiResponse<WorkoutPlanResponse>> assign(@PathVariable UUID id, @PathVariable UUID clientId) {
        WorkoutPlanResponse response = assignPlanToClientUseCase.execute(id, clientId);
        return ResponseEntity.ok(ApiResponse.of(response, "Plan assigned successfully"));
    }
}
