package com.plantcare.repository;

import com.plantcare.entity.CareTask;
import com.plantcare.entity.Plant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface CareTaskRepository extends JpaRepository<CareTask, Long> {
    List<CareTask> findByPlant(Plant plant);
    List<CareTask> findByPlantId(Long plantId);
    
    @Query("SELECT ct FROM CareTask ct WHERE ct.plant.user.id = ?1")
    List<CareTask> findByUserId(Long userId);
    
    @Query("SELECT ct FROM CareTask ct WHERE ct.scheduledDate <= ?1 AND ct.status = 'PENDING'")
    List<CareTask> findOverdueTasks(LocalDateTime date);
}