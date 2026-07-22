package com.lbtrainer.auth.infrastructure.persistence;

import com.lbtrainer.auth.application.port.outbound.PersonalTrainerRepository;
import com.lbtrainer.auth.domain.PersonalTrainer;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.Optional;
import java.util.UUID;

@Component
@RequiredArgsConstructor
public class SpringPersonalTrainerRepository implements PersonalTrainerRepository {

    private final PersonalTrainerJpaRepository jpaRepository;

    @Override
    public PersonalTrainer save(PersonalTrainer personalTrainer) {
        return jpaRepository.save(personalTrainer);
    }

    @Override
    public Optional<PersonalTrainer> findById(UUID id) {
        return jpaRepository.findById(id);
    }

    @Override
    public Optional<PersonalTrainer> findByUserId(UUID userId) {
        return jpaRepository.findByUserId(userId);
    }

    @Override
    public boolean existsByCref(String cref) {
        return jpaRepository.existsByCref(cref);
    }
}
