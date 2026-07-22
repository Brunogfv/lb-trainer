package com.lbtrainer.auth.infrastructure.persistence;

import com.lbtrainer.auth.domain.PersonalTrainer;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface PersonalTrainerJpaRepository extends JpaRepository<PersonalTrainer, UUID> {

    Optional<PersonalTrainer> findByUserId(UUID userId);

    boolean existsByCref(String cref);
}
