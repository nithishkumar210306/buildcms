package com.smartcms.repository;

import com.smartcms.model.entity.Task;
import com.smartcms.model.enums.TaskStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.UUID;

@Repository
public interface TaskRepository extends JpaRepository<Task, UUID> {
    List<Task> findByProjectIdOrderBySequenceOrder(UUID projectId);
    List<Task> findByProjectIdAndStatus(UUID projectId, TaskStatus status);
    List<Task> findByAssignedToId(UUID userId);

    @Query("SELECT AVG(t.completionPercentage) FROM Task t WHERE t.project.id = :projectId")
    Double avgCompletionByProject(UUID projectId);
}
