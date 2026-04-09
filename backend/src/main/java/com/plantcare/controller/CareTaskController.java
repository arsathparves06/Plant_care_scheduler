package com.plantcare.controller;

import com.plantcare.entity.CareTask;
import com.plantcare.security.UserDetailsImpl;
import com.plantcare.service.CareTaskService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/care-tasks")
public class CareTaskController {
    
    @Autowired
    private CareTaskService careTaskService;
    
    @GetMapping
    public ResponseEntity<List<CareTask>> getUserTasks(Authentication auth) {
        UserDetailsImpl userDetails = (UserDetailsImpl) auth.getPrincipal();
        List<CareTask> tasks = careTaskService.getUserTasks(userDetails.getId());
        return ResponseEntity.ok(tasks);
    }
    
    @PostMapping
    public ResponseEntity<CareTask> createTask(@RequestBody CareTask task) {
        CareTask savedTask = careTaskService.createTask(task);
        return ResponseEntity.ok(savedTask);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<CareTask> getTask(@PathVariable Long id) {
        Optional<CareTask> task = careTaskService.getTaskById(id);
        return task.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<CareTask> updateTask(@PathVariable Long id, @RequestBody CareTask task) {
        task.setId(id);
        CareTask updatedTask = careTaskService.updateTask(task);
        return ResponseEntity.ok(updatedTask);
    }
    
    @PutMapping("/{id}/complete")
    public ResponseEntity<CareTask> completeTask(@PathVariable Long id) {
        CareTask completedTask = careTaskService.completeTask(id);
        if (completedTask != null) {
            return ResponseEntity.ok(completedTask);
        }
        return ResponseEntity.notFound().build();
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteTask(@PathVariable Long id) {
        careTaskService.deleteTask(id);
        return ResponseEntity.ok().build();
    }
}