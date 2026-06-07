package com.smartcms.model.entity;

import jakarta.persistence.*;
import lombok.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "worker_attendance")
@EntityListeners(AuditingEntityListener.class)
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class WorkerAttendance {
    @Id @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "worker_id", nullable = false)
    private Worker worker;

    @Column(name = "attendance_date", nullable = false)
    private LocalDate attendanceDate;

    @Column(name = "is_present")
    @Builder.Default
    private boolean isPresent = true;

    @Column(name = "hours_worked", precision = 4, scale = 2)
    @Builder.Default
    private BigDecimal hoursWorked = new BigDecimal("8.00");

    @Column(name = "overtime_hours", precision = 4, scale = 2)
    @Builder.Default
    private BigDecimal overtimeHours = BigDecimal.ZERO;

    @Column(name = "wage_for_day", precision = 10, scale = 2)
    private BigDecimal wageForDay;

    private String notes;

    @CreatedDate @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;
}
