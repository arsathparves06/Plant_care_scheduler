import React from 'react';
import { taskAPI } from '../services/api';
import { theme } from '../styles/theme';

const TaskList = ({ tasks, onUpdate }) => {
  const handleComplete = async (id) => {
    try {
      await taskAPI.completeTask(id);
      onUpdate();
    } catch (error) {
      console.error('Error completing task:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await taskAPI.deleteTask(id);
        onUpdate();
      } catch (error) {
        console.error('Error deleting task:', error);
      }
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      PENDING: '#FFC107',
      COMPLETED: '#4CAF50',
      OVERDUE: '#F44336',
      CANCELLED: '#999'
    };
    return colors[status] || '#999';
  };

  const isOverdue = (scheduledDate, status) => {
    return status === 'PENDING' && new Date(scheduledDate) < new Date();
  };

  if (tasks.length === 0) {
    return (
      <div style={styles.empty}>
        <div style={styles.emptyIcon}>📅</div>
        <h3 style={styles.emptyTitle}>No Tasks Scheduled</h3>
        <p style={styles.emptyText}>Create your first care task to keep your plants healthy and happy!</p>
      </div>
    );
  }

  return (
    <div style={styles.list}>
      {tasks.map(task => {
        const taskStatus = isOverdue(task.scheduledDate, task.status) ? 'OVERDUE' : task.status;
        const taskIcon = {
          'Watering': '💧',
          'Fertilizing': '🌱',
          'Pruning': '✂️',
          'Repotting': '🪣',
          'Health Check': '🔍'
        }[task.taskType] || '📅';
        
        return (
          <div key={task.id} className="plant-card fade-in" style={styles.card}>
            <div style={styles.cardHeader}>
              <div style={styles.taskInfo}>
                <div style={styles.taskIcon}>{taskIcon}</div>
                <div>
                  <h3 style={styles.taskType}>{task.taskType}</h3>
                  <p style={styles.plantName}>🌿 {task.plant?.name || 'Unknown Plant'}</p>
                </div>
              </div>
              <div 
                className={`status-${taskStatus.toLowerCase()}`}
                style={styles.statusBadge}
              >
                {taskStatus}
              </div>
            </div>
            
            <div style={styles.cardBody}>
              {task.description && (
                <div style={styles.description}>
                  <span style={styles.label}>📝 Description:</span>
                  <p style={styles.descriptionText}>{task.description}</p>
                </div>
              )}
              <div style={styles.dateInfo}>
                <div style={styles.dateItem}>
                  <span style={styles.label}>📅 Scheduled:</span>
                  <span style={styles.dateValue}>{new Date(task.scheduledDate).toLocaleString()}</span>
                </div>
                {task.completedDate && (
                  <div style={styles.dateItem}>
                    <span style={styles.label}>✅ Completed:</span>
                    <span style={styles.dateValue}>{new Date(task.completedDate).toLocaleString()}</span>
                  </div>
                )}
              </div>
            </div>
            
            <div style={styles.cardFooter}>
              <div style={styles.cardActions}>
                {task.status === 'PENDING' && (
                  <button 
                    onClick={() => handleComplete(task.id)}
                    className="btn-primary"
                    style={styles.completeBtn}
                  >
                    ✅ Complete
                  </button>
                )}
                <button 
                  onClick={() => handleDelete(task.id)}
                  style={styles.deleteBtn}
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

const styles = {
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
    marginTop: '1rem'
  },
  card: {
    backgroundColor: 'white',
    borderRadius: '16px',
    padding: '0',
    boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
    border: '1px solid rgba(76, 175, 80, 0.15)',
    overflow: 'hidden'
  },
  cardHeader: {
    background: 'linear-gradient(135deg, #E8F5E8 0%, #F1F8E9 100%)',
    padding: '1.5rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid rgba(76, 175, 80, 0.1)'
  },
  taskInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem'
  },
  taskIcon: {
    fontSize: '2rem'
  },
  taskType: {
    margin: 0,
    color: '#2E7D32',
    fontFamily: 'Poppins, sans-serif',
    fontWeight: '600',
    fontSize: '1.2rem'
  },
  plantName: {
    margin: '0.25rem 0 0 0',
    color: '#6C757D',
    fontSize: '0.9rem',
    fontWeight: '400'
  },
  statusBadge: {
    padding: '0.5rem 1rem',
    borderRadius: '20px',
    fontSize: '0.8rem',
    fontWeight: '600',
    fontFamily: 'Poppins, sans-serif',
    textTransform: 'capitalize'
  },
  cardBody: {
    padding: '1.5rem'
  },
  description: {
    marginBottom: '1rem'
  },
  label: {
    fontSize: '0.9rem',
    fontWeight: '500',
    color: '#6C757D'
  },
  descriptionText: {
    margin: '0.5rem 0 0 0',
    padding: '0.75rem',
    backgroundColor: '#F8F9FA',
    borderRadius: '8px',
    borderLeft: '3px solid #4CAF50',
    fontSize: '0.9rem',
    color: '#495057',
    fontStyle: 'italic'
  },
  dateInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
  },
  dateItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0.5rem',
    backgroundColor: '#F8F9FA',
    borderRadius: '6px'
  },
  dateValue: {
    fontSize: '0.9rem',
    color: '#495057',
    fontWeight: '500'
  },
  cardFooter: {
    padding: '1rem 1.5rem',
    backgroundColor: '#F8F9FA',
    borderTop: '1px solid rgba(76, 175, 80, 0.1)'
  },
  cardActions: {
    display: 'flex',
    gap: '0.75rem',
    justifyContent: 'flex-end'
  },
  completeBtn: {
    padding: '0.5rem 1rem',
    fontSize: '0.9rem',
    borderRadius: '6px'
  },
  deleteBtn: {
    padding: '0.5rem 1rem',
    backgroundColor: '#DC3545',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontFamily: 'Poppins, sans-serif',
    fontWeight: '500',
    transition: '0.3s ease-in-out'
  },
  empty: {
    textAlign: 'center',
    padding: '4rem 2rem',
    backgroundColor: 'white',
    borderRadius: '16px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.08)',
    border: '1px solid rgba(76, 175, 80, 0.1)'
  },
  emptyIcon: {
    fontSize: '4rem',
    marginBottom: '1rem'
  },
  emptyTitle: {
    color: '#2E7D32',
    fontFamily: 'Poppins, sans-serif',
    fontWeight: '600',
    fontSize: '1.5rem',
    margin: '0 0 1rem 0'
  },
  emptyText: {
    color: '#6C757D',
    fontSize: '1rem',
    margin: 0
  }
};

export default TaskList;