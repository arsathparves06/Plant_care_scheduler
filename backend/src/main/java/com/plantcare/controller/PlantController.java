package com.plantcare.controller;

import com.plantcare.entity.Plant;
import com.plantcare.security.UserDetailsImpl;
import com.plantcare.service.PlantService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/plants")
public class PlantController {
    
    @Autowired
    private PlantService plantService;
    
    @GetMapping
    public ResponseEntity<List<Plant>> getUserPlants(Authentication auth) {
        UserDetailsImpl userDetails = (UserDetailsImpl) auth.getPrincipal();
        List<Plant> plants = plantService.getUserPlants(userDetails.getId());
        return ResponseEntity.ok(plants);
    }
    
    @GetMapping("/search")
    public ResponseEntity<List<Plant>> searchPlants(
            @RequestParam String query,
            @RequestParam(required = false) String type,
            @RequestParam(required = false) String status,
            Authentication auth) {
        UserDetailsImpl userDetails = (UserDetailsImpl) auth.getPrincipal();
        List<Plant> results = plantService.searchPlants(query, type, status, userDetails.getId());
        return ResponseEntity.ok(results);
    }
    
    @PostMapping
    public ResponseEntity<?> createPlant(@Valid @RequestBody Plant plant, Authentication auth) {
        try {
            System.out.println("Create plant request received");
            System.out.println("Authentication: " + (auth != null ? auth.getName() : "null"));
            System.out.println("Plant data: " + plant.getName());
            
            if (auth == null) {
                System.out.println("No authentication found - returning 403");
                return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Authentication required");
            }
            
            if (plant.getName() == null || plant.getName().trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Plant name is required");
            }
            
            Plant savedPlant = plantService.createPlant(plant, auth);
            System.out.println("Plant created successfully: " + savedPlant.getId());
            return ResponseEntity.status(HttpStatus.CREATED).body(savedPlant);
        } catch (Exception e) {
            System.out.println("Error creating plant: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body("Error creating plant: " + e.getMessage());
        }
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Plant> getPlant(@PathVariable Long id) {
        Optional<Plant> plant = plantService.getPlantById(id);
        return plant.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Plant> updatePlant(@PathVariable Long id, @RequestBody Plant plant) {
        plant.setId(id);
        Plant updatedPlant = plantService.updatePlant(plant);
        return ResponseEntity.ok(updatedPlant);
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deletePlant(@PathVariable Long id) {
        plantService.deletePlant(id);
        return ResponseEntity.ok().build();
    }
}