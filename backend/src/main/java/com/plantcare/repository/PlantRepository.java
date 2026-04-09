package com.plantcare.repository;

import com.plantcare.entity.Plant;
import com.plantcare.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface PlantRepository extends JpaRepository<Plant, Long> {
    List<Plant> findByUser(User user);
    List<Plant> findByUserId(Long userId);
}