import React, { useState } from 'react';
import { taskAPI } from '../services/api';

const TaskForm = ({ plants, onClose, onTaskCreated }) => {
  const [task, setTask] = useState({
    taskType: '',
    description: '',
    scheduledDate: '',
    plant: { id: '' }
  });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const taskData = {
        ...task,
        scheduledDate: new Date(task.scheduledDate).toISOString()
      };
      await taskAPI.createTask(taskData);
      onTaskCreated();
    } catch (error) {
      setError('Error creating task: ' + (error.response?.data || error.message));
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'plantId') {
      setTask({ ...task, plant: { id: value } });
    } else {
      setTask({ ...task, [name]: value });
    }
  };

  const taskTypes = [
    'Watering',
    'Fertilizing',
    'Pruning',
    'Repotting',
    'Pest Control',
    'Health Check',
    'Other'
  ];

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <div style={styles.header}>
          <h2>Add Care Task</h2>
          <button onClick={onClose} style={styles.closeBtn}>×</button>
        </div>
        
        <form onSubmit={handleSubmit} style={styles.form}>
          {error && <div style={styles.error}>{error}</div>}
          
          <select
            name="plantId"
            value={task.plant.id}
            onChange={handleChange}
            style={styles.input}
            required
          >
            <option value="">Select a plant *</option>
            {plants.map(plant => (
              <option key={plant.id} value={plant.id}>
                {plant.name}
              </option>
            ))}
          </select>
          
          <select
            name="taskType"
            value={task.taskType}
            onChange={handleChange}
            style={styles.input}
            required
          >
            <option value="">Select task type *</option>
            {taskTypes.map(type => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          
          <input
            type="datetime-local"
            name="scheduledDate"
            value={task.scheduledDate}
            onChange={handleChange}
            style={styles.input}
            required
          />
          
          <textarea
            name="description"
            placeholder="Task description"
            value={task.description}
            onChange={handleChange}
            style={{...styles.input, minHeight: '80px'}}
          />
          
          <div style={styles.actions}>
            <button type="button" onClick={onClose} style={styles.cancelBtn}>
              Cancel
            </button>
            <button type="submit" style={styles.submitBtn}>
              Add Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000
  },
  modal: {
    backgroundColor: 'white',
    borderRadius: '8px',
    width: '90%',
    maxWidth: '500px',
    maxHeight: '90vh',
    overflow: 'auto'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem',
    borderBottom: '1px solid #ddd'
  },
  closeBtn: {
    background: 'none',
    border: 'none',
    fontSize: '1.5rem',
    cursor: 'pointer'
  },
  form: {
    padding: '1rem'
  },
  input: {
    width: '100%',
    padding: '0.75rem',
    marginBottom: '1rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '1rem',
    resize: 'vertical'
  },
  actions: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'flex-end'
  },
  cancelBtn: {
    padding: '0.75rem 1.5rem',
    backgroundColor: '#f5f5f5',
    border: '1px solid #ddd',
    borderRadius: '4px',
    cursor: 'pointer'
  },
  submitBtn: {
    padding: '0.75rem 1.5rem',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
  },
  error: {
    color: 'red',
    marginBottom: '1rem'
  }
};

export default TaskForm;