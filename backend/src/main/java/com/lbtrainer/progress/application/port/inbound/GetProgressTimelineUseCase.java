package com.lbtrainer.progress.application.port.inbound;

import com.lbtrainer.progress.application.dto.ProgressResponse;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

public interface GetProgressTimelineUseCase {

    List<ProgressResponse> execute(UUID clientId, LocalDate startDate, LocalDate endDate);
}
