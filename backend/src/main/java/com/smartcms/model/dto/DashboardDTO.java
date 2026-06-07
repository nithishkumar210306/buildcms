package com.smartcms.model.dto;

import lombok.*;
import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class DashboardDTO {
    private long totalProjects;
    private long activeProjects;
    private long completedProjects;
    private long delayedProjects;
    private BigDecimal totalBudget;
    private BigDecimal totalActualCost;
    private double averageCompletion;
    private long totalWorkers;
    private long totalContractors;
    private List<ProjectDTO> recentProjects;
    private Map<String, Long> projectsByStatus;
    private Map<String, BigDecimal> budgetByMonth;
}
