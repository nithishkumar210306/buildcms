package com.smartcms.repository;

import com.smartcms.model.entity.User;
import com.smartcms.model.enums.Role;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface UserRepository extends JpaRepository<User, UUID> {
    Optional<User> findByEmail(String email);
    boolean existsByEmail(String email);
    Page<User> findByTenantId(UUID tenantId, Pageable pageable);
    Page<User> findByTenantIdAndRole(UUID tenantId, Role role, Pageable pageable);
    
    @Query("SELECT u FROM User u WHERE u.tenant.id = :tenantId AND " +
           "(LOWER(u.name) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(u.email) LIKE LOWER(CONCAT('%', :search, '%')))")
    Page<User> searchByTenant(UUID tenantId, String search, Pageable pageable);
}
