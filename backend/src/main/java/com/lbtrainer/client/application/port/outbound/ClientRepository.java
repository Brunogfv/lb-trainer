package com.lbtrainer.client.application.port.outbound;

import com.lbtrainer.client.domain.ClientProfile;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface ClientRepository {

    Optional<ClientProfile> findById(UUID id);

    ClientProfile save(ClientProfile clientProfile);

    Page<ClientProfile> findByTrainerId(UUID trainerId, Pageable pageable);

    List<ClientProfile> findByTrainerIdAndNameContaining(UUID trainerId, String name);

    long countByTrainerId(UUID trainerId);

    void delete(ClientProfile clientProfile);
}
