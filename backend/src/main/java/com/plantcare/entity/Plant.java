package com.plantcare.entity;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonIgnore;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "plants")
public class Plant {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String name;
    
    private String species;
    private String location;
    private String notes;
    private Integer wateringFrequency; // days between watering
    private LocalDateTime lastWateredDate;
    private LocalDateTime nextWateringDate;
    private String imageUrl;
    private String careInstructions;
    
    @Enumerated(EnumType.STRING)
    private HealthStatus healthStatus;
    
    @Enumerated(EnumType.STRING)
    private PlantType plantType;
    
    private LocalDateTime createdAt;
    
    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;
    
    @OneToMany(mappedBy = "plant", cascade = CascadeType.ALL)
    @JsonIgnore
    private List<CareTask> careTasks;
    
    public enum HealthStatus {
        EXCELLENT, GOOD, FAIR, POOR, CRITICAL
    }
    
    public enum PlantType {
        INDOOR, OUTDOOR, SUCCULENT, HERB, FLOWERING, FOLIAGE
    }
    
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        if (healthStatus == null) {
            healthStatus = HealthStatus.GOOD;
        }
        if (wateringFrequency == null) {
            wateringFrequency = 7; // default weekly watering
        }
        updateNextWateringDate();
    }
    
    @PreUpdate
    protected void onUpdate() {
        updateNextWateringDate();
    }
    
    private void updateNextWateringDate() {
        if (lastWateredDate != null && wateringFrequency != null) {
            nextWateringDate = lastWateredDate.plusDays(wateringFrequency);
        }
    }
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    
    public String getSpecies() { return species; }
    public void setSpecies(String species) { this.species = species; }
    
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
    
    public HealthStatus getHealthStatus() { return healthStatus; }
    public void setHealthStatus(HealthStatus healthStatus) { this.healthStatus = healthStatus; }
    
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    
    public List<CareTask> getCareTasks() { return careTasks; }
    public void setCareTasks(List<CareTask> careTasks) { this.careTasks = careTasks; }
    
    public Integer getWateringFrequency() { return wateringFrequency; }
    public void setWateringFrequency(Integer wateringFrequency) { 
        this.wateringFrequency = wateringFrequency;
        updateNextWateringDate();
    }
    
    public LocalDateTime getLastWateredDate() { return lastWateredDate; }
    public void setLastWateredDate(LocalDateTime lastWateredDate) { 
        this.lastWateredDate = lastWateredDate;
        updateNextWateringDate();
    }
    
    public LocalDateTime getNextWateringDate() { return nextWateringDate; }
    public void setNextWateringDate(LocalDateTime nextWateringDate) { this.nextWateringDate = nextWateringDate; }
    
    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
    
    public String getCareInstructions() { return careInstructions; }
    public void setCareInstructions(String careInstructions) { this.careInstructions = careInstructions; }
    
    public PlantType getPlantType() { return plantType; }
    public void setPlantType(PlantType plantType) { this.plantType = plantType; }
}