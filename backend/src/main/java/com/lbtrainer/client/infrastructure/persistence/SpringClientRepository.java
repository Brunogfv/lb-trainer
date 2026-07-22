package com.lbtrainer.client.infrastructure.persistence;

import com.lbtrainer.client.application.port.outbound.ClientRepository;
import com.lbtrainer.client.domain.ClientProfile;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Component
@RequiredArgsConstructor
public class SpringClientRepository implements ClientRepository {

    private final ClientJpaRepository jpaRepository;

    @Override
    public Optional<ClientProfile> findById(UUID id) {
        return jpaRepository.findById(id);
    }

    @Override
    public ClientProfile save(ClientProfile clientProfile) {
        return jpaRepository.save(clientProfile);
    }

    @Override
    public Page<ClientProfile> findByTrainerId(UUID trainerId, Pageable pageable) {
        return jpaRepository.findByTrainerId(trainerId, pageable);
    }

    @Override
    public List<ClientProfile> findByTrainerIdAndNameContaining(UUID trainerId, String name) {
        return jpaRepository.findByTrainerIdAndNameContaining(trainerId, name);
    }

    @Override
    public long countByTrainerId(UUID trainerId) {
        return jpaRepository.countByTrainerId(trainerId);
    }

    @Override
    public void delete(ClientProfile clientProfile) {
        jpaRepository.delete(clientProfile);
    }
}
