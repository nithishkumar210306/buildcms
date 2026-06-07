package com.smartcms.model.dto;

import com.smartcms.model.enums.TaskCategory;
import com.smartcms.model.enums.TaskStatus;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class TaskDTO {
    private UUID id;
    private UUID projectId;
    private String projectName;
    private UUID assignedToId;
    private String assignedToName;
    private String title;
    private String description;
    private TaskCategory category;
    private TaskStatus status;
    private LocalDate startDate;
    private LocalDate dueDate;
    private LocalDate completedDate;
    private int completionPercentage;
    private BigDecimal estimatedCost;
    private BigDecimal actualCost;
    private int sequenceOrder;
    private LocalDateTime createdAt;
}
