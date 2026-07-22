package com.lbtrainer.progress.infrastructure.persistence;

import com.lbtrainer.progress.domain.ProgressRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Repository
public interface ProgressJpaRepository extends JpaRepository<ProgressRecord, UUID> {

    List<ProgressRecord> findByClientIdOrderByDateDesc(UUID clientId);

    List<ProgressRecord> findByClientIdAndDateBetween(UUID clientId, LocalDate startDate, LocalDate endDate);
}
