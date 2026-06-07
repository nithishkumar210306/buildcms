package com.smartcms.model.entity;

import jakarta.persistence.*;
import lombok.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "material_estimates")
@EntityListeners(AuditingEntityListener.class)
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class MaterialEstimate {
    @Id @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "project_id", nullable = false)
    private Project project;

    @Column(name = "material_name", nullable = false)
    private String materialName;

    private String unit;

    @Column(name = "estimated_quantity", precision = 12, scale = 2)
    private BigDecimal estimatedQuantity;

    @Column(name = "actual_quantity", precision = 12, scale = 2)
    @Builder.Default
    private BigDecimal actualQuantity = BigDecimal.ZERO;

    @Column(name = "unit_cost", precision = 10, scale = 2)
    private BigDecimal unitCost;

    @Column(name = "estimated_total_cost", precision = 15, scale = 2)
    private BigDecimal estimatedTotalCost;

    @Column(name = "actual_total_cost", precision = 15, scale = 2)
    @Builder.Default
    private BigDecimal actualTotalCost = BigDecimal.ZERO;

    @Column(name = "supplier_name")
    private String supplierName;

    @CreatedDate @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @LastModifiedDate @Column(name = "updated_at")
    private LocalDateTime updatedAt;
}
