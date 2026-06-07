package com.smartcms.service;

import com.smartcms.exception.BadRequestException;
import com.smartcms.exception.ResourceNotFoundException;
import com.smartcms.model.dto.*;
import com.smartcms.model.entity.Project;
import com.smartcms.model.entity.User;
import com.smartcms.model.enums.ProjectStatus;
import com.smartcms.repository.ProjectRepository;
import com.smartcms.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class ProjectService {

    private final ProjectRepository projectRepository;
    private final UserRepository userRepository;
    private final CostEstimationService costEstimationService;
    private final NotificationService notificationService;

    @Transactional
    public ProjectDTO createProject(ProjectCreateRequest request, UUID customerId, UUID tenantId) {
        User customer = userRepository.findById(customerId)
            .orElseThrow(() -> new ResourceNotFoundException("Customer not found"));

        // Generate AI cost estimate
        BigDecimal predictedCost = null;
        if (request.getBuiltUpAreaSqft() != null) {
            try {
                var estimation = costEstimationService.estimateCost(
                    new CostEstimationRequest() {{
                        setBuildingType(request.getBuildingType());
                        setBuiltUpAreaSqft(request.getBuiltUpAreaSqft());
                        setNumberOfFloors(request.getNumberOfFloors());
                        setCity(request.getCity());
                        setConstructionQuality("STANDARD");
                    }}
                );
                predictedCost = estimation.getTotalEstimatedCost();
            } catch (Exception e) {
                log.warn("Could not generate AI cost prediction: {}", e.getMessage());
            }
        }

        Project project = projectRepository.save(Project.builder()
            .tenant(customer.getTenant())
            .customer(customer)
            .name(request.getName())
            .description(request.getDescription())
            .buildingType(request.getBuildingType())
            .address(request.getAddress())
            .city(request.getCity())
            .state(request.getState())
            .pinCode(request.getPinCode())
            .landAreaSqft(request.getLandAreaSqft())
            .builtUpAreaSqft(request.getBuiltUpAreaSqft())
            .numberOfFloors(request.getNumberOfFloors())
            .estimatedBudget(request.getEstimatedBudget())
            .startDate(request.getStartDate())
            .expectedEndDate(request.getExpectedEndDate())
            .predictedCost(predictedCost)
            .status(ProjectStatus.DRAFT)
            .build());

        notificationService.notifyProjectCreated(project);
        log.info("Project created: {} for customer {}", project.getName(), customer.getEmail());

        return mapToDTO(project);
    }

    @Transactional(readOnly = true)
    public Page<ProjectDTO> getProjects(UUID tenantId, UUID customerId, ProjectStatus status, Pageable pageable) {
        Page<Project> projects;
        if (customerId != null) {
            projects = projectRepository.findByTenantIdAndCustomerId(tenantId, customerId, pageable);
        } else if (status != null) {
            projects = projectRepository.findByTenantIdAndStatus(tenantId, status, pageable);
        } else {
            projects = projectRepository.findByTenantId(tenantId, pageable);
        }
        return projects.map(this::mapToDTO);
    }

    @Transactional(readOnly = true)
    public ProjectDTO getProject(UUID id, UUID tenantId) {
        return projectRepository.findByIdAndTenantId(id, tenantId)
            .map(this::mapToDTO)
            .orElseThrow(() -> new ResourceNotFoundException("Project not found: " + id));
    }

    @Transactional
    public ProjectDTO updateProjectStatus(UUID id, UUID tenantId, ProjectStatus status) {
        Project project = projectRepository.findByIdAndTenantId(id, tenantId)
            .orElseThrow(() -> new ResourceNotFoundException("Project not found"));

        validateStatusTransition(project.getStatus(), status);
        project.setStatus(status);

        if (status == ProjectStatus.COMPLETED) {
            project.setActualEndDate(LocalDate.now());
            project.setCompletionPercentage(100);
        }

        Project saved = projectRepository.save(project);
        notificationService.notifyProjectStatusChanged(saved);
        return mapToDTO(saved);
    }

    @Transactional
    public ProjectDTO updateProjectProgress(UUID id, UUID tenantId) {
        Project project = projectRepository.findByIdAndTenantId(id, tenantId)
            .orElseThrow(() -> new ResourceNotFoundException("Project not found"));

        // Recalculate from tasks
        if (project.getTasks() != null && !project.getTasks().isEmpty()) {
            int avgCompletion = (int) project.getTasks().stream()
                .mapToInt(t -> t.getCompletionPercentage())
                .average()
                .orElse(0);
            project.setCompletionPercentage(avgCompletion);
        }

        // Check delay
        if (project.getExpectedEndDate() != null && LocalDate.now().isAfter(project.getExpectedEndDate())
            && project.getStatus() != ProjectStatus.COMPLETED) {
            project.setDelayed(true);
            project.setDelayDays((int) ChronoUnit.DAYS.between(project.getExpectedEndDate(), LocalDate.now()));
        }

        return mapToDTO(projectRepository.save(project));
    }

    private void validateStatusTransition(ProjectStatus current, ProjectStatus next) {
        // Basic validation - can be expanded with state machine
        if (current == ProjectStatus.COMPLETED || current == ProjectStatus.CANCELLED) {
            throw new BadRequestException("Cannot change status from " + current);
        }
    }

    public ProjectDTO mapToDTO(Project project) {
        return ProjectDTO.builder()
            .id(project.getId())
            .name(project.getName())
            .description(project.getDescription())
            .buildingType(project.getBuildingType())
            .status(project.getStatus())
            .address(project.getAddress())
            .city(project.getCity())
            .state(project.getState())
            .pinCode(project.getPinCode())
            .latitude(project.getLatitude())
            .longitude(project.getLongitude())
            .landAreaSqft(project.getLandAreaSqft())
            .builtUpAreaSqft(project.getBuiltUpAreaSqft())
            .numberOfFloors(project.getNumberOfFloors())
            .estimatedBudget(project.getEstimatedBudget())
            .actualCost(project.getActualCost())
            .startDate(project.getStartDate())
            .expectedEndDate(project.getExpectedEndDate())
            .actualEndDate(project.getActualEndDate())
            .completionPercentage(project.getCompletionPercentage())
            .isDelayed(project.isDelayed())
            .delayDays(project.getDelayDays())
            .predictedCost(project.getPredictedCost())
            .predictedCompletionDate(project.getPredictedCompletionDate())
            .customerId(project.getCustomer().getId())
            .customerName(project.getCustomer().getName())
            .tenantId(project.getTenant().getId())
            .createdAt(project.getCreatedAt())
            .updatedAt(project.getUpdatedAt())
            .build();
    }
}
