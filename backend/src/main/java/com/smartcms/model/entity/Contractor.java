package com.smartcms.model.entity;

import com.smartcms.model.enums.ContractorStatus;
import jakarta.persistence.*;
import lombok.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "contractors")
@EntityListeners(AuditingEntityListener.class)
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class Contractor {
    @Id @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "tenant_id", nullable = false)
    private Tenant tenant;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "company_name")
    private String companyName;

    @Column(name = "license_number", unique = true)
    private String licenseNumber;

    @ElementCollection
    @CollectionTable(name = "contractor_specializations", joinColumns = @JoinColumn(name = "contractor_id"))
    @Column(name = "specialization")
    private List<String> specializations;

    @Column(name = "years_of_experience")
    private int yearsOfExperience;

    @Column(name = "daily_rate", precision = 10, scale = 2)
    private BigDecimal dailyRate;

    @Column(name = "average_rating", precision = 3, scale = 2)
    @Builder.Default
    private BigDecimal averageRating = BigDecimal.ZERO;

    @Column(name = "total_reviews")
    @Builder.Default
    private int totalReviews = 0;

    @Column(name = "completed_projects")
    @Builder.Default
    private int completedProjects = 0;

    @Enumerated(EnumType.STRING)
    @Builder.Default
    private ContractorStatus status = ContractorStatus.AVAILABLE;

    @Column(name = "portfolio_url")
    private String portfolioUrl;

    @Column(name = "profile_summary", columnDefinition = "TEXT")
    private String profileSummary;

    @CreatedDate @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @LastModifiedDate @Column(name = "updated_at")
    private LocalDateTime updatedAt;
}
