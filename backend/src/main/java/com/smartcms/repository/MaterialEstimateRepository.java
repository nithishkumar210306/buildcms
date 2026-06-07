package com.smartcms.repository;

import com.smartcms.model.entity.MaterialEstimate;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Repository
public interface MaterialEstimateRepository extends JpaRepository<MaterialEstimate, UUID> {
    List<MaterialEstimate> findByProjectId(UUID projectId);

    @Query("SELECT SUM(m.estimatedTotalCost) FROM MaterialEstimate m WHERE m.project.id = :projectId")
    BigDecimal sumEstimatedCostByProject(UUID projectId);

    @Query("SELECT SUM(m.actualTotalCost) FROM MaterialEstimate m WHERE m.project.id = :projectId")
    BigDecimal sumActualCostByProject(UUID projectId);
}
