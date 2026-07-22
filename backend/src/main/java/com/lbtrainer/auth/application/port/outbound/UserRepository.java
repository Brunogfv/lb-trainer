package com.lbtrainer.auth.application.port.outbound;

import com.lbtrainer.auth.domain.User;

import java.util.Optional;
import java.util.UUID;

public interface UserRepository {

    Optional<User> findByEmail(String email);

    User save(User user);

    boolean existsByEmail(String email);

    Optional<User> findById(UUID id);
}
