package com.smartcms.service;

import com.smartcms.model.entity.Project;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
@RequiredArgsConstructor
@Slf4j
public class NotificationService {

    private final SimpMessagingTemplate messagingTemplate;

    public void notifyProjectCreated(Project project) {
        try {
            messagingTemplate.convertAndSend(
                "/topic/tenant/" + project.getTenant().getId() + "/notifications",
                Map.of(
                    "type", "PROJECT_CREATED",
                    "message", "New project created: " + project.getName(),
                    "projectId", project.getId().toString()
                )
            );
        } catch (Exception e) {
            log.warn("Could not send WebSocket notification: {}", e.getMessage());
        }
    }

    public void notifyProjectStatusChanged(Project project) {
        try {
            messagingTemplate.convertAndSend(
                "/topic/tenant/" + project.getTenant().getId() + "/notifications",
                Map.of(
                    "type", "PROJECT_STATUS_CHANGED",
                    "message", "Project " + project.getName() + " status changed to " + project.getStatus(),
                    "projectId", project.getId().toString(),
                    "status", project.getStatus().toString()
                )
            );
        } catch (Exception e) {
            log.warn("Could not send WebSocket notification: {}", e.getMessage());
        }
    }

    public void notifyTaskCompleted(String tenantId, String taskTitle, String projectName) {
        try {
            messagingTemplate.convertAndSend(
                "/topic/tenant/" + tenantId + "/notifications",
                Map.of(
                    "type", "TASK_COMPLETED",
                    "message", "Task '" + taskTitle + "' in project '" + projectName + "' completed"
                )
            );
        } catch (Exception e) {
            log.warn("Could not send WebSocket notification: {}", e.getMessage());
        }
    }

    public void notifyBudgetAlert(String tenantId, String projectName, String message) {
        try {
            messagingTemplate.convertAndSend(
                "/topic/tenant/" + tenantId + "/alerts",
                Map.of(
                    "type", "BUDGET_ALERT",
                    "message", message,
                    "project", projectName
                )
            );
        } catch (Exception e) {
            log.warn("Could not send WebSocket notification: {}", e.getMessage());
        }
    }
}
