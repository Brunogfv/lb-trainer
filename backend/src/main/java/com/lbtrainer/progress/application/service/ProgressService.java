package com.lbtrainer.progress.application.service;

import com.lbtrainer.progress.application.dto.ProgressRequest;
import com.lbtrainer.progress.application.dto.ProgressResponse;
import com.lbtrainer.progress.application.port.inbound.GetProgressTimelineUseCase;
import com.lbtrainer.progress.application.port.inbound.LogProgressUseCase;
import com.lbtrainer.progress.application.port.outbound.ProgressRepository;
import com.lbtrainer.progress.domain.ProgressRecord;
import com.lbtrainer.progress.infrastructure.persistence.ProgressMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ProgressService implements LogProgressUseCase, GetProgressTimelineUseCase {

    private final ProgressRepository progressRepository;
    private final ProgressMapper progressMapper;

    @Override
    public ProgressResponse execute(ProgressRequest request) {
        UUID clientId = request.clientId();

        ProgressRecord record = progressMapper.toEntity(request);
        record.setClientId(clientId);

        record = progressRepository.save(record);

        return progressMapper.toResponse(record);
    }

    @Override
    public List<ProgressResponse> execute(UUID clientId, LocalDate startDate, LocalDate endDate) {
        List<ProgressRecord> records;

        if (startDate != null && endDate != null) {
            records = progressRepository.findByClientIdAndDateBetween(clientId, startDate, endDate);
        } else {
            records = progressRepository.findByClientIdOrderByDateDesc(clientId);
        }

        return records.stream()
                .map(progressMapper::toResponse)
                .toList();
    }
}
