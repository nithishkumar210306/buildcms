package com.smartcms.model.dto;

import com.smartcms.model.enums.Role;
import lombok.*;
import java.time.LocalDateTime;
import java.util.UUID;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class UserDTO {
    private UUID id;
    private String name;
    private String email;
    private String phoneNumber;
    private Role role;
    private String profilePictureUrl;
    private boolean isActive;
    private UUID tenantId;
    private String tenantName;
    private LocalDateTime createdAt;
    private LocalDateTime lastLoginAt;
}
