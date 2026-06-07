package com.smartcms.controller;

import com.smartcms.model.dto.*;
import com.smartcms.model.enums.ProjectStatus;
import com.smartcms.service.ProjectService;
import com.smartcms.util.SecurityUtils;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/projects")
@RequiredArgsConstructor
@Tag(name = "Projects", description = "Project management endpoints")
@SecurityRequirement(name = "bearerAuth")
public class ProjectController {

    private final ProjectService projectService;

    @PostMapping
    @Operation(summary = "Create a new project")
    @PreAuthorize("hasAnyRole('ADMIN', 'CUSTOMER')")
    public ResponseEntity<ApiResponse<ProjectDTO>> createProject(@Valid @RequestBody ProjectCreateRequest request) {
        UUID userId = SecurityUtils.getCurrentUserId();
        UUID tenantId = SecurityUtils.getCurrentTenantId();
        ProjectDTO project = projectService.createProject(request, userId, tenantId);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success("Project created", project));
    }

    @GetMapping
    @Operation(summary = "Get all projects")
    public ResponseEntity<ApiResponse<Page<ProjectDTO>>> getProjects(
        @RequestParam(required = false) UUID customerId,
        @RequestParam(required = false) ProjectStatus status,
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "10") int size,
        @RequestParam(defaultValue = "createdAt") String sortBy,
        @RequestParam(defaultValue = "desc") String sortDir
    ) {
        UUID tenantId = SecurityUtils.getCurrentTenantId();
        Sort sort = sortDir.equalsIgnoreCase("asc") ? Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();
        Page<ProjectDTO> projects = projectService.getProjects(tenantId, customerId, status, PageRequest.of(page, size, sort));
        return ResponseEntity.ok(ApiResponse.success(projects));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get project by ID")
    public ResponseEntity<ApiResponse<ProjectDTO>> getProject(@PathVariable UUID id) {
        UUID tenantId = SecurityUtils.getCurrentTenantId();
        return ResponseEntity.ok(ApiResponse.success(projectService.getProject(id, tenantId)));
    }

    @PatchMapping("/{id}/status")
    @Operation(summary = "Update project status")
    @PreAuthorize("hasAnyRole('ADMIN', 'CONTRACTOR')")
    public ResponseEntity<ApiResponse<ProjectDTO>> updateStatus(
        @PathVariable UUID id,
        @RequestParam ProjectStatus status
    ) {
        UUID tenantId = SecurityUtils.getCurrentTenantId();
        return ResponseEntity.ok(ApiResponse.success(projectService.updateProjectStatus(id, tenantId, status)));
    }

    @PostMapping("/{id}/recalculate-progress")
    @Operation(summary = "Recalculate project progress from tasks")
    public ResponseEntity<ApiResponse<ProjectDTO>> recalculateProgress(@PathVariable UUID id) {
        UUID tenantId = SecurityUtils.getCurrentTenantId();
        return ResponseEntity.ok(ApiResponse.success(projectService.updateProjectProgress(id, tenantId)));
    }
}
