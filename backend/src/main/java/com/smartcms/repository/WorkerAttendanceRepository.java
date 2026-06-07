package com.smartcms.repository;

import com.smartcms.model.entity.WorkerAttendance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface WorkerAttendanceRepository extends JpaRepository<WorkerAttendance, UUID> {
    List<WorkerAttendance> findByWorkerIdAndAttendanceDateBetween(UUID workerId, LocalDate start, LocalDate end);
    Optional<WorkerAttendance> findByWorkerIdAndAttendanceDate(UUID workerId, LocalDate date);
    
    @Query("SELECT SUM(a.wageForDay) FROM WorkerAttendance a WHERE a.worker.id = :workerId " +
           "AND a.attendanceDate BETWEEN :start AND :end")
    java.math.BigDecimal sumWagesByWorkerAndPeriod(UUID workerId, LocalDate start, LocalDate end);
}
