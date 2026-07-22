package com.lbtrainer.workout.application.service;

import com.lbtrainer.shared.exception.BusinessException;
import com.lbtrainer.shared.exception.ResourceNotFoundException;
import com.lbtrainer.workout.application.dto.SessionRequest;
import com.lbtrainer.workout.application.dto.SessionResponse;
import com.lbtrainer.workout.application.dto.SetLogRequest;
import com.lbtrainer.workout.application.dto.SetResponse;
import com.lbtrainer.workout.application.port.outbound.ExerciseSetRepository;
import com.lbtrainer.workout.application.port.outbound.WorkoutDayRepository;
import com.lbtrainer.workout.application.port.outbound.WorkoutSessionRepository;
import com.lbtrainer.workout.domain.*;
import com.lbtrainer.workout.infrastructure.persistence.mapper.WorkoutSessionMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.Optional;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class WorkoutSessionServiceTest {

    @Mock
    private WorkoutSessionRepository workoutSessionRepository;
    @Mock
    private WorkoutDayRepository workoutDayRepository;
    @Mock
    private ExerciseSetRepository exerciseSetRepository;
    @Mock
    private WorkoutSessionMapper workoutSessionMapper;

    private WorkoutSessionService service;

    @BeforeEach
    void setUp() {
        service = new WorkoutSessionService(workoutSessionRepository, workoutDayRepository, exerciseSetRepository, workoutSessionMapper);
    }

    @Test
    void shouldStartSession() {
        var dayId = UUID.randomUUID();
        var clientId = UUID.randomUUID();
        var request = new SessionRequest(clientId, dayId, LocalDate.now());
        var day = new WorkoutDay();
        var session = createSession(UUID.randomUUID(), clientId, dayId, SessionStatus.IN_PROGRESS);
        var response = createSessionResponse(session.getId(), clientId, dayId, SessionStatus.IN_PROGRESS);

        when(workoutDayRepository.findById(dayId)).thenReturn(Optional.of(day));
        when(workoutSessionRepository.save(any())).thenReturn(session);
        when(workoutSessionMapper.toResponse(session)).thenReturn(response);

        var result = service.execute(request);

        assertThat(result.getStatus()).isEqualTo(SessionStatus.IN_PROGRESS);
        assertThat(result.getClientId()).isEqualTo(clientId);
    }

    @Test
    void shouldThrowWhenStartingSessionWithInvalidDay() {
        var dayId = UUID.randomUUID();
        var request = new SessionRequest(UUID.randomUUID(), dayId, LocalDate.now());

        when(workoutDayRepository.findById(dayId)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> service.execute(request))
                .isInstanceOf(ResourceNotFoundException.class)
                .hasMessageContaining("WorkoutDay");
    }

    @Test
    void shouldLogSet() {
        var sessionId = UUID.randomUUID();
        var session = createSession(sessionId, UUID.randomUUID(), UUID.randomUUID(), SessionStatus.IN_PROGRESS);
        session.setSets(new ArrayList<>());
        var request = new SetLogRequest(UUID.randomUUID(), 10, BigDecimal.valueOf(50), 2, BigDecimal.valueOf(8), true);
        var savedSet = new ExerciseSet();

        when(workoutSessionRepository.findById(sessionId)).thenReturn(Optional.of(session));
        when(exerciseSetRepository.save(any())).thenReturn(savedSet);
        when(workoutSessionMapper.toSetResponse(savedSet)).thenReturn(new SetResponse());

        var result = service.logSet(sessionId, request);

        assertThat(result).isNotNull();
        verify(exerciseSetRepository).save(any());
    }

    @Test
    void shouldThrowWhenLoggingSetOnNonInProgressSession() {
        var sessionId = UUID.randomUUID();
        var session = createSession(sessionId, UUID.randomUUID(), UUID.randomUUID(), SessionStatus.COMPLETED);
        var request = new SetLogRequest(UUID.randomUUID(), 10, BigDecimal.valueOf(50), null, null, false);

        when(workoutSessionRepository.findById(sessionId)).thenReturn(Optional.of(session));

        assertThatThrownBy(() -> service.logSet(sessionId, request))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("not in progress");
    }

    @Test
    void shouldCompleteSession() {
        var sessionId = UUID.randomUUID();
        var session = createSession(sessionId, UUID.randomUUID(), UUID.randomUUID(), SessionStatus.IN_PROGRESS);
        var response = createSessionResponse(sessionId, session.getClientId(), session.getWorkoutDayId(), SessionStatus.COMPLETED);

        when(workoutSessionRepository.findById(sessionId)).thenReturn(Optional.of(session));
        when(workoutSessionRepository.save(session)).thenReturn(session);
        when(workoutSessionMapper.toResponse(session)).thenReturn(response);

        var result = service.complete(sessionId);

        assertThat(result.getStatus()).isEqualTo(SessionStatus.COMPLETED);
        assertThat(session.getEndTime()).isNotNull();
    }

    @Test
    void shouldThrowWhenCompletingNonInProgressSession() {
        var sessionId = UUID.randomUUID();
        var session = createSession(sessionId, UUID.randomUUID(), UUID.randomUUID(), SessionStatus.COMPLETED);

        when(workoutSessionRepository.findById(sessionId)).thenReturn(Optional.of(session));

        assertThatThrownBy(() -> service.complete(sessionId))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("not in progress");
    }

    @Test
    void shouldGetSessionById() {
        var id = UUID.randomUUID();
        var session = createSession(id, UUID.randomUUID(), UUID.randomUUID(), SessionStatus.IN_PROGRESS);
        var response = createSessionResponse(id, session.getClientId(), session.getWorkoutDayId(), SessionStatus.IN_PROGRESS);

        when(workoutSessionRepository.findById(id)).thenReturn(Optional.of(session));
        when(workoutSessionMapper.toResponse(session)).thenReturn(response);

        var result = service.getById(id);

        assertThat(result.getId()).isEqualTo(id);
    }

    @Test
    void shouldThrowWhenSessionNotFound() {
        var id = UUID.randomUUID();
        when(workoutSessionRepository.findById(id)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> service.getById(id))
                .isInstanceOf(ResourceNotFoundException.class)
                .hasMessageContaining("WorkoutSession");
    }

    private WorkoutSession createSession(UUID id, UUID clientId, UUID workoutDayId, SessionStatus status) {
        var s = new WorkoutSession();
        s.setId(id);
        s.setClientId(clientId);
        s.setWorkoutDayId(workoutDayId);
        s.setDate(LocalDate.now());
        s.setStartTime(LocalTime.now());
        s.setStatus(status);
        s.setSets(new ArrayList<>());
        return s;
    }

    private SessionResponse createSessionResponse(UUID id, UUID clientId, UUID workoutDayId, SessionStatus status) {
        return SessionResponse.builder()
                .id(id)
                .clientId(clientId)
                .workoutDayId(workoutDayId)
                .status(status)
                .build();
    }
}
