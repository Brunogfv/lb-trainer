package com.lbtrainer.auth.application.port.outbound;

import com.lbtrainer.auth.domain.PersonalTrainer;

import java.util.Optional;
import java.util.UUID;

public interface PersonalTrainerRepository {

    PersonalTrainer save(PersonalTrainer personalTrainer);

    Optional<PersonalTrainer> findById(UUID id);

    Optional<PersonalTrainer> findByUserId(UUID userId);

    boolean existsByCref(String cref);
}
