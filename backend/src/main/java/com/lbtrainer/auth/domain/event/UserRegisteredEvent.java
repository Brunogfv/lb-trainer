package com.lbtrainer.auth.domain.event;

import com.lbtrainer.auth.domain.UserRole;
import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.UUID;

@Data
@AllArgsConstructor
public class UserRegisteredEvent {

    private UUID userId;
    private String email;
    private UserRole role;
}
