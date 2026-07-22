package com.lbtrainer.workout.application.service;

import com.lbtrainer.auth.application.port.outbound.PersonalTrainerRepository;
import com.lbtrainer.auth.domain.PersonalTrainer;
import com.lbtrainer.shared.dto.PagedResponse;
import com.lbtrainer.shared.exception.ResourceNotFoundException;
import com.lbtrainer.shared.util.PaginationUtils;
import com.lbtrainer.shared.util.SecurityUtils;
import com.lbtrainer.workout.application.dto.WorkoutPlanRequest;
import com.lbtrainer.workout.application.dto.WorkoutPlanResponse;
import com.lbtrainer.workout.application.factory.WorkoutPlanFactory;
import com.lbtrainer.workout.application.port.inbound.AssignPlanToClientUseCase;
import com.lbtrainer.workout.application.port.inbound.CreateWorkoutPlanUseCase;
import com.lbtrainer.workout.application.port.inbound.GetWorkoutPlanUseCase;
import com.lbtrainer.workout.application.port.inbound.ListWorkoutPlanUseCase;
import com.lbtrainer.workout.application.port.outbound.WorkoutPlanRepository;
import com.lbtrainer.workout.domain.PlanStatus;
import com.lbtrainer.workout.domain.WorkoutPlan;
import com.lbtrainer.workout.infrastructure.persistence.mapper.WorkoutPlanMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class WorkoutPlanService implements CreateWorkoutPlanUseCase, AssignPlanToClientUseCase,
        GetWorkoutPlanUseCase, ListWorkoutPlanUseCase {

    private final WorkoutPlanRepository workoutPlanRepository;
    private final WorkoutPlanFactory workoutPlanFactory;
    private final WorkoutPlanMapper workoutPlanMapper;
    private final PersonalTrainerRepository personalTrainerRepository;

    @Override
    @Transactional
    public WorkoutPlanResponse execute(WorkoutPlanRequest request) {
        UUID currentUserId = SecurityUtils.getCurrentUserId();
        PersonalTrainer trainer = personalTrainerRepository.findByUserId(currentUserId)
                .orElseThrow(() -> new ResourceNotFoundException("PersonalTrainer", "userId", currentUserId));
        UUID trainerId = trainer.getId();
        WorkoutPlan plan = workoutPlanFactory.createFromRequest(request, trainerId);
        plan = workoutPlanRepository.save(plan);
        return workoutPlanMapper.toResponse(plan);
    }

    @Override
    @Transactional
    public WorkoutPlanResponse execute(UUID planId, UUID clientId) {
        WorkoutPlan plan = workoutPlanRepository.findById(planId)
                .orElseThrow(() -> new ResourceNotFoundException("WorkoutPlan", "id", planId));
        plan.setClientId(clientId);
        plan = workoutPlanRepository.save(plan);
        return workoutPlanMapper.toResponse(plan);
    }

    @Override
    @Transactional(readOnly = true)
    public WorkoutPlanResponse execute(UUID id) {
        WorkoutPlan plan = workoutPlanRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("WorkoutPlan", "id", id));
        return workoutPlanMapper.toResponse(plan);
    }

    @Override
    @Transactional(readOnly = true)
    public PagedResponse<WorkoutPlanResponse> execute(int page, int size, String search, PlanStatus status, UUID clientId) {
        Pageable pageable = PageRequest.of(page, size);
        Page<WorkoutPlan> planPage;
        if (clientId != null) {
            planPage = workoutPlanRepository.findByClientId(clientId, pageable);
        } else {
            planPage = workoutPlanRepository.findAll(pageable);
        }
        PagedResponse<WorkoutPlanResponse> response = PaginationUtils.toPagedResponse(planPage, workoutPlanMapper::toResponse);
        if ((search != null && !search.isBlank()) || status != null) {
            var filtered = response.getContent().stream()
                    .filter(p -> search == null || search.isBlank() || p.getName().toLowerCase().contains(search.toLowerCase()))
                    .filter(p -> status == null || p.getStatus() == status)
                    .collect(Collectors.toList());
            response = new PagedResponse<>(filtered, response.getPage(), response.getSize(), response.getTotalElements(), response.getTotalPages(), response.isFirst(), response.isLast());
        }
        return response;
    }
}
