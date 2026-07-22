package com.lbtrainer.client.application.dto;

import com.lbtrainer.client.domain.HealthGoal;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ClientRequest {

    @NotBlank(message = "Name is required")
    private String name;

    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    private String email;

    private String phone;

    private LocalDate birthDate;

    private String gender;

    private BigDecimal height;

    private BigDecimal weight;

    private HealthGoal goal;

    private String healthNotes;
}
