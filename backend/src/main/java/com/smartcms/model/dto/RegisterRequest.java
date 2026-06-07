package com.smartcms.model.dto;

import com.smartcms.model.enums.Role;
import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class RegisterRequest {
    @NotBlank @Size(min = 2, max = 100)
    private String name;

    @NotBlank @Email
    private String email;

    @NotBlank @Size(min = 8, max = 100)
    private String password;

    private String phoneNumber;

    @NotNull
    private Role role;

    private String tenantSubdomain;
}
