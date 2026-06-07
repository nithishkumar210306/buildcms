package com.smartcms.model.dto;

import com.smartcms.model.enums.ContractorStatus;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class ContractorDTO {
    private UUID id;
    private UUID userId;
    private String userName;
    private String userEmail;
    private String companyName;
    private String licenseNumber;
    private List<String> specializations;
    private int yearsOfExperience;
    private BigDecimal dailyRate;
    private BigDecimal averageRating;
    private int totalReviews;
    private int completedProjects;
    private ContractorStatus status;
    private String portfolioUrl;
    private String profileSummary;
    private LocalDateTime createdAt;
}
