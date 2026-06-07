package com.smartcms.model.entity;

import com.smartcms.model.enums.BuildingType;
import com.smartcms.model.enums.ProjectStatus;
import jakarta.persistence.*;
import lombok.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "projects", indexes = {
    @Index(name = "idx_projects_tenant", columnList = "tenant_id"),
    @Index(name = "idx_projects_customer", columnList = "customer_id"),
    @Index(name = "idx_projects_status", columnList = "status")
})
@EntityListeners(AuditingEntityListener.class)
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Project {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "tenant_id", nullable = false)
    private Tenant tenant;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "customer_id", nullable = false)
    private User customer;

    @Column(nullable = false)
    private String name;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Enumerated(EnumType.STRING)
    @Column(name = "building_type")
    private BuildingType buildingType;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @Builder.Default
    private ProjectStatus status = ProjectStatus.DRAFT;

    // Location
    private String address;
    private String city;
    private String state;
    @Column(name = "pin_code")
    private String pinCode;
    private Double latitude;
    private Double longitude;

    // Size & Budget
    @Column(name = "land_area_sqft", precision = 10, scale = 2)
    private BigDecimal landAreaSqft;

    @Column(name = "built_up_area_sqft", precision = 10, scale = 2)
    private BigDecimal builtUpAreaSqft;

    @Column(name = "number_of_floors")
    @Builder.Default
    private int numberOfFloors = 1;

    @Column(name = "estimated_budget", precision = 15, scale = 2)
    private BigDecimal estimatedBudget;

    @Column(name = "actual_cost", precision = 15, scale = 2)
    @Builder.Default
    private BigDecimal actualCost = BigDecimal.ZERO;

    // Timeline
    @Column(name = "start_date")
    private LocalDate startDate;

    @Column(name = "expected_end_date")
    private LocalDate expectedEndDate;

    @Column(name = "actual_end_date")
    private LocalDate actualEndDate;

    // Progress
    @Column(name = "completion_percentage")
    @Builder.Default
    private int completionPercentage = 0;

    @Column(name = "is_delayed")
    @Builder.Default
    private boolean isDelayed = false;

    @Column(name = "delay_days")
    @Builder.Default
    private int delayDays = 0;

    // AI Predictions
    @Column(name = "predicted_cost", precision = 15, scale = 2)
    private BigDecimal predictedCost;

    @Column(name = "predicted_completion_date")
    private LocalDate predictedCompletionDate;

    @OneToMany(mappedBy = "project", cascade = CascadeType.ALL)
    private List<Task> tasks;

    @OneToMany(mappedBy = "project", cascade = CascadeType.ALL)
    private List<ProjectContractor> contractors;

    @OneToMany(mappedBy = "project", cascade = CascadeType.ALL)
    private List<MaterialEstimate> materialEstimates;

    @CreatedDate
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @LastModifiedDate
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
}
