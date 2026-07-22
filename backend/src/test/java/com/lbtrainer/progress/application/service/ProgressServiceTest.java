package com.lbtrainer.progress.application.service;

import com.lbtrainer.progress.application.dto.ProgressRequest;
import com.lbtrainer.progress.application.dto.ProgressResponse;
import com.lbtrainer.progress.application.port.outbound.ProgressRepository;
import com.lbtrainer.progress.domain.ProgressRecord;
import com.lbtrainer.progress.infrastructure.persistence.ProgressMapper;
import com.lbtrainer.shared.util.SecurityUtils;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.MockedStatic;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ProgressServiceTest {

    @Mock
    private ProgressRepository progressRepository;
    @Mock
    private ProgressMapper progressMapper;

    private ProgressService service;

    @BeforeEach
    void setUp() {
        service = new ProgressService(progressRepository, progressMapper);
    }

    @Test
    void shouldLogProgress() {
        var clientId = UUID.randomUUID();
        var request = new ProgressRequest(clientId, LocalDate.now(), BigDecimal.valueOf(80), null, null, null, null, null, null);
        var entity = new ProgressRecord();
        var saved = createRecord(UUID.randomUUID(), clientId);
        var response = createResponse(saved.getId(), clientId);

        when(progressMapper.toEntity(request)).thenReturn(entity);
        when(progressRepository.save(entity)).thenReturn(saved);
        when(progressMapper.toResponse(saved)).thenReturn(response);

        try (var securityUtils = mockStatic(SecurityUtils.class)) {
            securityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(clientId);

            var result = service.execute(request);

            assertThat(result.getClientId()).isEqualTo(clientId);
            verify(progressRepository).save(entity);
        }
    }

    @Test
    void shouldGetTimeline() {
        var clientId = UUID.randomUUID();
        var record = createRecord(UUID.randomUUID(), clientId);
        var response = createResponse(record.getId(), clientId);

        when(progressRepository.findByClientIdOrderByDateDesc(clientId)).thenReturn(List.of(record));
        when(progressMapper.toResponse(record)).thenReturn(response);

        var result = service.execute(clientId, null, null);

        assertThat(result).hasSize(1);
        assertThat(result.get(0).getClientId()).isEqualTo(clientId);
    }

    @Test
    void shouldGetTimelineWithDateRange() {
        var clientId = UUID.randomUUID();
        var startDate = LocalDate.now().minusMonths(1);
        var endDate = LocalDate.now();
        var record = createRecord(UUID.randomUUID(), clientId);
        var response = createResponse(record.getId(), clientId);

        when(progressRepository.findByClientIdAndDateBetween(clientId, startDate, endDate)).thenReturn(List.of(record));
        when(progressMapper.toResponse(record)).thenReturn(response);

        var result = service.execute(clientId, startDate, endDate);

        assertThat(result).hasSize(1);
    }

    private ProgressRecord createRecord(UUID id, UUID clientId) {
        var r = new ProgressRecord();
        r.setId(id);
        r.setClientId(clientId);
        r.setDate(LocalDate.now());
        r.setWeight(BigDecimal.valueOf(80));
        r.setCreatedAt(Instant.now());
        r.setUpdatedAt(Instant.now());
        return r;
    }

    private ProgressResponse createResponse(UUID id, UUID clientId) {
        return ProgressResponse.builder()
                .id(id)
                .clientId(clientId)
                .date(LocalDate.now())
                .weight(BigDecimal.valueOf(80))
                .build();
    }
}
