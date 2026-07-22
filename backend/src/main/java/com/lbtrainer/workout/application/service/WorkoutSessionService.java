package com.lbtrainer.workout.application.service;

import com.lbtrainer.shared.exception.BusinessException;
import com.lbtrainer.shared.exception.ResourceNotFoundException;
import com.lbtrainer.workout.application.dto.SessionRequest;
import com.lbtrainer.workout.application.dto.SessionResponse;
import com.lbtrainer.workout.application.dto.SetLogRequest;
import com.lbtrainer.workout.application.dto.SetResponse;
import com.lbtrainer.workout.application.port.inbound.CompleteSessionUseCase;
import com.lbtrainer.workout.application.port.inbound.GetSessionUseCase;
import com.lbtrainer.workout.application.port.inbound.LogExerciseSetUseCase;
import com.lbtrainer.workout.application.port.inbound.StartWorkoutSessionUseCase;
import com.lbtrainer.workout.application.port.outbound.ExerciseSetRepository;
import com.lbtrainer.workout.application.port.outbound.WorkoutDayRepository;
import com.lbtrainer.workout.application.port.outbound.WorkoutSessionRepository;
import com.lbtrainer.workout.domain.ExerciseSet;
import com.lbtrainer.workout.domain.SessionStatus;
import com.lbtrainer.workout.domain.WorkoutDay;
import com.lbtrainer.workout.domain.WorkoutSession;
import com.lbtrainer.workout.infrastructure.persistence.mapper.WorkoutSessionMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalTime;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class WorkoutSessionService implements StartWorkoutSessionUseCase, LogExerciseSetUseCase, CompleteSessionUseCase, GetSessionUseCase {

    private final WorkoutSessionRepository workoutSessionRepository;
    private final WorkoutDayRepository workoutDayRepository;
    private final ExerciseSetRepository exerciseSetRepository;
    private final WorkoutSessionMapper workoutSessionMapper;

    @Override
    @Transactional
    public SessionResponse execute(SessionRequest request) {
        WorkoutDay day = workoutDayRepository.findById(request.workoutDayId())
                .orElseThrow(() -> new ResourceNotFoundException("WorkoutDay", "id", request.workoutDayId()));

        WorkoutSession session = new WorkoutSession();
        session.setClientId(request.clientId());
        session.setWorkoutDayId(request.workoutDayId());
        session.setDate(request.date());
        session.setStartTime(LocalTime.now());
        session.setStatus(SessionStatus.IN_PROGRESS);

        session = workoutSessionRepository.save(session);
        return workoutSessionMapper.toResponse(session);
    }

    @Override
    @Transactional
    public SetResponse logSet(UUID sessionId, SetLogRequest request) {
        WorkoutSession session = workoutSessionRepository.findById(sessionId)
                .orElseThrow(() -> new ResourceNotFoundException("WorkoutSession", "id", sessionId));

        if (session.getStatus() != SessionStatus.IN_PROGRESS) {
            throw new BusinessException("Session is not in progress");
        }

        int nextSetNumber = session.getSets().size() + 1;

        ExerciseSet set = new ExerciseSet();
        set.setWorkoutSession(session);
        set.setWorkoutExerciseId(request.workoutExerciseId());
        set.setSetNumber(nextSetNumber);
        set.setReps(request.reps());
        set.setWeight(request.weight());
        set.setRir(request.rir());
        set.setRpe(request.rpe());
        set.setCompleted(request.completed());

        set = exerciseSetRepository.save(set);
        return workoutSessionMapper.toSetResponse(set);
    }

    @Override
    @Transactional
    public SessionResponse complete(UUID sessionId) {
        WorkoutSession session = workoutSessionRepository.findById(sessionId)
                .orElseThrow(() -> new ResourceNotFoundException("WorkoutSession", "id", sessionId));

        if (session.getStatus() != SessionStatus.IN_PROGRESS) {
            throw new BusinessException("Session is not in progress");
        }

        session.setEndTime(LocalTime.now());
        session.setStatus(SessionStatus.COMPLETED);

        session = workoutSessionRepository.save(session);
        return workoutSessionMapper.toResponse(session);
    }

    @Override
    @Transactional(readOnly = true)
    public SessionResponse getById(UUID id) {
        WorkoutSession session = workoutSessionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("WorkoutSession", "id", id));
        return workoutSessionMapper.toResponse(session);
    }
}
