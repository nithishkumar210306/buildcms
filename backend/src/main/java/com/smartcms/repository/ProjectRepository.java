package com.smartcms.repository;

import com.smartcms.model.entity.Project;
import com.smartcms.model.enums.ProjectStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface ProjectRepository extends JpaRepository<Project, UUID> {
    Page<Project> findByTenantId(UUID tenantId, Pageable pageable);
    Page<Project> findByTenantIdAndCustomerId(UUID tenantId, UUID customerId, Pageable pageable);
    Page<Project> findByTenantIdAndStatus(UUID tenantId, ProjectStatus status, Pageable pageable);
    Optional<Project> findByIdAndTenantId(UUID id, UUID tenantId);
    
    @Query("SELECT p FROM Project p WHERE p.tenant.id = :tenantId AND p.isDelayed = true")
    List<Project> findDelayedProjects(UUID tenantId);
    
    @Query("SELECT COUNT(p) FROM Project p WHERE p.tenant.id = :tenantId AND p.status = :status")
    long countByTenantIdAndStatus(UUID tenantId, ProjectStatus status);

    @Query("SELECT SUM(p.estimatedBudget) FROM Project p WHERE p.tenant.id = :tenantId")
    java.math.BigDecimal sumEstimatedBudgetByTenant(UUID tenantId);
}
