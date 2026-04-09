import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { plantAPI, taskAPI } from '../services/api';
import PlantList from './PlantList';
import TaskList from './TaskList';
import PlantForm from './PlantForm';
import TaskForm from './TaskForm';
import { theme } from '../styles/theme';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [plants, setPlants] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [activeTab, setActiveTab] = useState('plants');
  const [showPlantForm, setShowPlantForm] = useState(false);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingPlant, setEditingPlant] = useState(null);

  useEffect(() => {
    loadPlants();
    loadTasks();
  }, []);

  const loadPlants = async () => {
    try {
      const response = await plantAPI.getPlants();
      setPlants(response.data);
    } catch (error) {
      console.error('Error loading plants:', error);
    }
  };

  const loadTasks = async () => {
    try {
      const response = await taskAPI.getTasks();
      setTasks(response.data);
    } catch (error) {
      console.error('Error loading tasks:', error);
    }
  };

  const handlePlantCreated = () => {
    setShowPlantForm(false);
    setEditingPlant(null);
    loadPlants();
  };

  const handleEditPlant = (plant) => {
    setEditingPlant(plant);
    setShowPlantForm(true);
  };

  const handleTaskCreated = () => {
    setShowTaskForm(false);
    loadTasks();
  };

  return (
    <div style={styles.container} className="fade-in">
      <header style={styles.header}>
        <div style={styles.headerLeft}>
          <span style={styles.logo}>🌱</span>
          <h1 style={styles.title}>PlantCare Pro</h1>
        </div>
        <div style={styles.userInfo}>
          <div style={styles.userDetails}>
            <span style={styles.welcomeText}>Welcome back,</span>
            <span style={styles.username}>{user.username}</span>
            <span style={styles.role}>({user.role})</span>
          </div>
          <button onClick={logout} className="btn-outline" style={styles.logoutBtn}>Logout</button>
        </div>
      </header>

      <nav style={styles.nav}>
        <button
          onClick={() => setActiveTab('plants')}
          style={{...styles.navBtn, ...(activeTab === 'plants' ? styles.activeTab : {})}}
        >
          🌿 My Plants
        </button>
        <button
          onClick={() => setActiveTab('tasks')}
          style={{...styles.navBtn, ...(activeTab === 'tasks' ? styles.activeTab : {})}}
        >
          📅 Care Tasks
        </button>
        <button
          onClick={() => setActiveTab('analytics')}
          style={{...styles.navBtn, ...(activeTab === 'analytics' ? styles.activeTab : {})}}
        >
          📈 Analytics
        </button>
      </nav>

      <main style={styles.main}>
        {activeTab === 'plants' && (
          <div className="slide-up">
            <div style={styles.sectionHeader}>
              <div>
                <h2 style={styles.sectionTitle}>🌿 My Garden Collection</h2>
                <p style={styles.sectionSubtitle}>Manage and monitor your beloved plants</p>
              </div>
              <button onClick={() => setShowPlantForm(true)} className="btn-primary">
                ➕ Add New Plant
              </button>
            </div>
            <div style={styles.statsRow}>
              <div style={styles.statCard}>
                <span style={styles.statNumber}>{plants.length}</span>
                <span style={styles.statLabel}>Total Plants</span>
              </div>
              <div style={styles.statCard}>
                <span style={styles.statNumber}>{plants.filter(p => p.healthStatus === 'EXCELLENT' || p.healthStatus === 'GOOD').length}</span>
                <span style={styles.statLabel}>Healthy Plants</span>
              </div>
              <div style={styles.statCard}>
                <span style={styles.statNumber}>{tasks.filter(t => t.status === 'PENDING').length}</span>
                <span style={styles.statLabel}>Pending Tasks</span>
              </div>
            </div>
            <PlantList plants={plants} onUpdate={loadPlants} onEdit={handleEditPlant} />
            {showPlantForm && (
              <PlantForm
                onClose={() => {
                  setShowPlantForm(false);
                  setEditingPlant(null);
                }}
                onPlantCreated={handlePlantCreated}
                editPlant={editingPlant}
              />
            )}
          </div>
        )}

        {activeTab === 'tasks' && (
          <div className="slide-up">
            <div style={styles.sectionHeader}>
              <div>
                <h2 style={styles.sectionTitle}>📅 Care Schedule</h2>
                <p style={styles.sectionSubtitle}>Keep track of your plant care routine</p>
              </div>
              <button onClick={() => setShowTaskForm(true)} className="btn-primary">
                ➕ Schedule Task
              </button>
            </div>
            <TaskList tasks={tasks} onUpdate={loadTasks} />
            {showTaskForm && (
              <TaskForm
                plants={plants}
                onClose={() => setShowTaskForm(false)}
                onTaskCreated={handleTaskCreated}
              />
            )}
          </div>
        )}
        
        {activeTab === 'analytics' && (
          <div className="slide-up">
            <div style={styles.sectionHeader}>
              <div>
                <h2 style={styles.sectionTitle}>📈 Plant Analytics</h2>
                <p style={styles.sectionSubtitle}>Insights into your plant care journey</p>
              </div>
            </div>
            <div style={styles.analyticsGrid}>
              <div style={styles.analyticsCard}>
                <h3>🌱 Plant Health Overview</h3>
                <div style={styles.healthChart}>
                  {['EXCELLENT', 'GOOD', 'FAIR', 'POOR', 'CRITICAL'].map(status => {
                    const count = plants.filter(p => p.healthStatus === status).length;
                    return (
                      <div key={status} style={styles.healthItem}>
                        <span className={`health-${status.toLowerCase()}`}>{status}</span>
                        <span style={styles.healthCount}>{count}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div style={styles.analyticsCard}>
                <h3>📅 Task Completion Rate</h3>
                <div style={styles.taskStats}>
                  <div style={styles.taskStat}>
                    <span>Completed: {tasks.filter(t => t.status === 'COMPLETED').length}</span>
                  </div>
                  <div style={styles.taskStat}>
                    <span>Pending: {tasks.filter(t => t.status === 'PENDING').length}</span>
                  </div>
                  <div style={styles.taskStat}>
                    <span>Overdue: {tasks.filter(t => t.status === 'OVERDUE').length}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #E8F5E8 0%, #F1F8E9 100%)'
  },
  header: {
    background: 'linear-gradient(135deg, #2E7D32 0%, #4CAF50 100%)',
    color: 'white',
    padding: '1.5rem 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 4px 8px rgba(0,0,0,0.12)'
  },
  headerLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem'
  },
  logo: {
    fontSize: '2rem'
  },
  title: {
    margin: 0,
    fontFamily: 'Poppins, sans-serif',
    fontWeight: '600',
    fontSize: '1.8rem'
  },
  userInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem'
  },
  userDetails: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end'
  },
  welcomeText: {
    fontSize: '0.8rem',
    opacity: 0.9
  },
  username: {
    fontWeight: '600',
    fontSize: '1rem'
  },
  role: {
    fontSize: '0.8rem',
    opacity: 0.8
  },
  logoutBtn: {
    padding: '0.5rem 1rem',
    backgroundColor: 'transparent',
    color: 'white',
    border: '2px solid white',
    borderRadius: '8px',
    cursor: 'pointer',
    fontFamily: 'Poppins, sans-serif',
    fontWeight: '500',
    transition: '0.3s ease-in-out'
  },
  nav: {
    backgroundColor: 'white',
    padding: '0 2rem',
    borderBottom: '1px solid #E9ECEF',
    display: 'flex',
    gap: '0',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
  },
  navBtn: {
    padding: '1rem 2rem',
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
    borderBottom: '3px solid transparent',
    fontFamily: 'Poppins, sans-serif',
    fontWeight: '500',
    fontSize: '0.95rem',
    transition: '0.3s ease-in-out',
    color: '#495057'
  },
  activeTab: {
    borderBottomColor: '#4CAF50',
    color: '#2E7D32',
    backgroundColor: 'rgba(76, 175, 80, 0.05)'
  },
  main: {
    padding: '2rem',
    maxWidth: '1200px',
    margin: '0 auto'
  },
  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '2rem',
    padding: '1rem 0'
  },
  sectionTitle: {
    margin: 0,
    fontFamily: 'Poppins, sans-serif',
    fontWeight: '600',
    fontSize: '1.5rem',
    color: '#2E7D32'
  },
  sectionSubtitle: {
    margin: '0.5rem 0 0 0',
    color: '#6C757D',
    fontSize: '0.9rem'
  },
  statsRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1rem',
    marginBottom: '2rem'
  },
  statCard: {
    background: 'white',
    padding: '1.5rem',
    borderRadius: '12px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.08)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    border: '1px solid rgba(76, 175, 80, 0.1)'
  },
  statNumber: {
    fontSize: '2rem',
    fontWeight: '700',
    color: '#2E7D32',
    fontFamily: 'Poppins, sans-serif'
  },
  statLabel: {
    fontSize: '0.9rem',
    color: '#6C757D',
    marginTop: '0.5rem'
  },
  analyticsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem'
  },
  analyticsCard: {
    background: 'white',
    padding: '2rem',
    borderRadius: '12px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.08)',
    border: '1px solid rgba(76, 175, 80, 0.1)'
  },
  healthChart: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    marginTop: '1rem'
  },
  healthItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0.5rem',
    borderRadius: '6px',
    backgroundColor: '#F8F9FA'
  },
  healthCount: {
    fontWeight: '600',
    fontSize: '1.1rem'
  },
  taskStats: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    marginTop: '1rem'
  },
  taskStat: {
    padding: '1rem',
    backgroundColor: '#F8F9FA',
    borderRadius: '8px',
    borderLeft: '4px solid #4CAF50'
  }
};

export default Dashboard;