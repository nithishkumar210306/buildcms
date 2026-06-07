package com.smartcms.model.dto;

import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class WorkerDTO {
    private UUID id;
    private UUID projectId;
    private String projectName;
    private String name;
    private String phone;
    private String skillType;
    private BigDecimal dailyWage;
    private boolean isActive;
    private LocalDateTime createdAt;
}
