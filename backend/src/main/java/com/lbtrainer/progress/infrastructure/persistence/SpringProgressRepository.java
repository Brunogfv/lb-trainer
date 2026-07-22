package com.lbtrainer.progress.infrastructure.persistence;

import com.lbtrainer.progress.application.port.outbound.ProgressRepository;
import com.lbtrainer.progress.domain.ProgressRecord;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Component
@RequiredArgsConstructor
public class SpringProgressRepository implements ProgressRepository {

    private final ProgressJpaRepository jpaRepository;

    @Override
    public Optional<ProgressRecord> findById(UUID id) {
        return jpaRepository.findById(id);
    }

    @Override
    public ProgressRecord save(ProgressRecord record) {
        return jpaRepository.save(record);
    }

    @Override
    public List<ProgressRecord> findByClientIdOrderByDateDesc(UUID clientId) {
        return jpaRepository.findByClientIdOrderByDateDesc(clientId);
    }

    @Override
    public List<ProgressRecord> findByClientIdAndDateBetween(UUID clientId, LocalDate startDate, LocalDate endDate) {
        return jpaRepository.findByClientIdAndDateBetween(clientId, startDate, endDate);
    }
}
