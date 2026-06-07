package com.smartcms.repository;

import com.smartcms.model.entity.Contractor;
import com.smartcms.model.enums.ContractorStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface ContractorRepository extends JpaRepository<Contractor, UUID> {
    Page<Contractor> findByTenantIdAndStatus(UUID tenantId, ContractorStatus status, Pageable pageable);
    Page<Contractor> findByTenantId(UUID tenantId, Pageable pageable);
    Optional<Contractor> findByUserId(UUID userId);
    
    @Query("SELECT c FROM Contractor c WHERE c.tenant.id = :tenantId AND " +
           "(:specialization IS NULL OR :specialization MEMBER OF c.specializations) AND " +
           "c.status = 'AVAILABLE' ORDER BY c.averageRating DESC")
    Page<Contractor> findAvailableBySpecialization(UUID tenantId, String specialization, Pageable pageable);
}
