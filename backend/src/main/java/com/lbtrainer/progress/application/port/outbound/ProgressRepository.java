package com.lbtrainer.progress.application.port.outbound;

import com.lbtrainer.progress.domain.ProgressRecord;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface ProgressRepository {

    Optional<ProgressRecord> findById(UUID id);

    ProgressRecord save(ProgressRecord record);

    List<ProgressRecord> findByClientIdOrderByDateDesc(UUID clientId);

    List<ProgressRecord> findByClientIdAndDateBetween(UUID clientId, LocalDate startDate, LocalDate endDate);
}
