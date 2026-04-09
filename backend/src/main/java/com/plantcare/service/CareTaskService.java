package com.plantcare.service;

import com.plantcare.entity.CareTask;
import com.plantcare.entity.Plant;
import com.plantcare.repository.CareTaskRepository;
import com.plantcare.security.UserDetailsImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class CareTaskService {
    
    @Autowired
    private CareTaskRepository careTaskRepository;
    
    public List<CareTask> getUserTasks(Long userId) {
        return careTaskRepository.findByUserId(userId);
    }
    
    public CareTask createTask(CareTask task) {
        return careTaskRepository.save(task);
    }
    
    public Optional<CareTask> getTaskById(Long id) {
        return careTaskRepository.findById(id);
    }
    
    public CareTask updateTask(CareTask task) {
        return careTaskRepository.save(task);
    }
    
    public CareTask completeTask(Long id) {
        Optional<CareTask> taskOpt = careTaskRepository.findById(id);
        if (taskOpt.isPresent()) {
            CareTask task = taskOpt.get();
            task.setStatus(CareTask.TaskStatus.COMPLETED);
            task.setCompletedDate(LocalDateTime.now());
            return careTaskRepository.save(task);
        }
        return null;
    }
    
    public void deleteTask(Long id) {
        careTaskRepository.deleteById(id);
    }
}