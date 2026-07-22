package com.lbtrainer.client.infrastructure.persistence;

import com.lbtrainer.client.domain.ClientProfile;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface ClientJpaRepository extends JpaRepository<ClientProfile, UUID> {

    Page<ClientProfile> findByTrainerId(UUID trainerId, Pageable pageable);

    @Query("""
            SELECT c FROM ClientProfile c
            WHERE c.trainerId = :trainerId
            AND c.userId IN (SELECT u.id FROM com.lbtrainer.auth.domain.User u WHERE LOWER(u.name) LIKE LOWER(CONCAT('%', :name, '%')))
            """)
    List<ClientProfile> findByTrainerIdAndNameContaining(@Param("trainerId") UUID trainerId, @Param("name") String name);

    long countByTrainerId(UUID trainerId);
}
