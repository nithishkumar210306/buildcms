package com.smartcms.repository;

import com.smartcms.model.entity.Worker;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.UUID;

@Repository
public interface WorkerRepository extends JpaRepository<Worker, UUID> {
    Page<Worker> findByTenantId(UUID tenantId, Pageable pageable);
    List<Worker> findByProjectId(UUID projectId);
    List<Worker> findByProjectIdAndIsActive(UUID projectId, boolean isActive);
}
