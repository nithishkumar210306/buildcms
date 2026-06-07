package com.smartcms.model.dto;

import com.smartcms.model.enums.BuildingType;
import com.smartcms.model.enums.ProjectStatus;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class ProjectDTO {
    private UUID id;
    private String name;
    private String description;
    private BuildingType buildingType;
    private ProjectStatus status;
    private String address;
    private String city;
    private String state;
    private String pinCode;
    private Double latitude;
    private Double longitude;
    private BigDecimal landAreaSqft;
    private BigDecimal builtUpAreaSqft;
    private int numberOfFloors;
    private BigDecimal estimatedBudget;
    private BigDecimal actualCost;
    private LocalDate startDate;
    private LocalDate expectedEndDate;
    private LocalDate actualEndDate;
    private int completionPercentage;
    private boolean isDelayed;
    private int delayDays;
    private BigDecimal predictedCost;
    private LocalDate predictedCompletionDate;
    private UUID customerId;
    private String customerName;
    private UUID tenantId;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
