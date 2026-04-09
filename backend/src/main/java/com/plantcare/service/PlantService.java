package com.plantcare.service;

import com.plantcare.entity.Plant;
import com.plantcare.entity.User;
import com.plantcare.repository.PlantRepository;
import com.plantcare.security.UserDetailsImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class PlantService {
    
    @Autowired
    private PlantRepository plantRepository;
    
    public List<Plant> getUserPlants(Long userId) {
        return plantRepository.findByUserId(userId);
    }
    
    public Plant createPlant(Plant plant, Authentication auth) {
        UserDetailsImpl userDetails = (UserDetailsImpl) auth.getPrincipal();
        User user = new User();
        user.setId(userDetails.getId());
        plant.setUser(user);
        return plantRepository.save(plant);
    }
    
    public Optional<Plant> getPlantById(Long id) {
        return plantRepository.findById(id);
    }
    
    public Plant updatePlant(Plant plant) {
        return plantRepository.save(plant);
    }
    
    public void deletePlant(Long id) {
        plantRepository.deleteById(id);
    }
    
    public List<Plant> searchPlants(String query, String type, String status, Long userId) {
        List<Plant> plants = plantRepository.findByUserId(userId);
        return plants.stream()
            .filter(plant -> {
                boolean matchesQuery = query == null || query.isEmpty() ||
                    plant.getName().toLowerCase().contains(query.toLowerCase()) ||
                    (plant.getSpecies() != null && plant.getSpecies().toLowerCase().contains(query.toLowerCase())) ||
                    (plant.getLocation() != null && plant.getLocation().toLowerCase().contains(query.toLowerCase()));
                
                boolean matchesType = type == null || type.isEmpty() || 
                    (plant.getPlantType() != null && plant.getPlantType().toString().equals(type));
                
                boolean matchesStatus = status == null || status.isEmpty() ||
                    (plant.getHealthStatus() != null && plant.getHealthStatus().toString().equals(status));
                
                return matchesQuery && matchesType && matchesStatus;
            })
            .toList();
    }
}