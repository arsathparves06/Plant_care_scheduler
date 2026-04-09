import React, { useState, useEffect } from 'react';
import { plantAPI } from '../services/api';
import { theme } from '../styles/theme';
import PlantSearch from './PlantSearch';

const PlantList = ({ plants, onUpdate, onEdit }) => {
  const [filteredPlants, setFilteredPlants] = useState(plants);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({ type: '', status: '' });

  useEffect(() => {
    let filtered = plants;

    if (searchTerm) {
      filtered = filtered.filter(plant => 
        plant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (plant.species && plant.species.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (plant.location && plant.location.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    if (filters.type) {
      filtered = filtered.filter(plant => plant.plantType === filters.type);
    }

    if (filters.status) {
      filtered = filtered.filter(plant => plant.healthStatus === filters.status);
    }

    setFilteredPlants(filtered);
  }, [plants, searchTerm, filters]);

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const handleFilter = (newFilters) => {
    setFilters(newFilters);
  };
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this plant?')) {
      try {
        await plantAPI.deletePlant(id);
        onUpdate();
      } catch (error) {
        console.error('Error deleting plant:', error);
      }
    }
  };

  const handleEdit = (plant) => {
    if (onEdit) {
      onEdit(plant);
    }
  };

  const getHealthColor = (status) => {
    const colors = {
      EXCELLENT: '#4CAF50',
      GOOD: '#8BC34A',
      FAIR: '#FFC107',
      POOR: '#FF9800',
      CRITICAL: '#F44336'
    };
    return colors[status] || '#999';
  };

  return (
    <div>
      <PlantSearch onSearch={handleSearch} onFilter={handleFilter} />
      
      {plants.length === 0 ? (
        <div style={styles.empty}>
          <div style={styles.emptyIcon}>🌱</div>
          <h3 style={styles.emptyTitle}>Your Garden Awaits!</h3>
          <p style={styles.emptyText}>Start your plant care journey by adding your first plant.</p>
        </div>
      ) : filteredPlants.length === 0 ? (
        <div style={styles.empty}>
          <div style={styles.emptyIcon}>🔍</div>
          <h3 style={styles.emptyTitle}>No Plants Found</h3>
          <p style={styles.emptyText}>Try adjusting your search or filters.</p>
        </div>
      ) : (
        <div>
          <div style={styles.resultsInfo}>
            Showing {filteredPlants.length} of {plants.length} plants
          </div>
          <div style={styles.grid}>
            {filteredPlants.map(plant => (
        <div key={plant.id} className="plant-card fade-in" style={styles.card}>
          <div style={styles.cardHeader}>
            <div style={styles.plantIcon}>🌿</div>
            <div 
              className={`health-${plant.healthStatus?.toLowerCase()}`}
              style={styles.healthBadge}
            >
              {plant.healthStatus}
            </div>
          </div>
          
          <div style={styles.cardBody}>
            <h3 style={styles.plantName}>{plant.name}</h3>
            <div style={styles.plantDetails}>
              <div style={styles.detailItem}>
                <span style={styles.detailLabel}>🌱 Species:</span>
                <span style={styles.detailValue}>{plant.species || 'Not specified'}</span>
              </div>
              <div style={styles.detailItem}>
                <span style={styles.detailLabel}>📍 Location:</span>
                <span style={styles.detailValue}>{plant.location || 'Not specified'}</span>
              </div>
              {plant.plantType && (
                <div style={styles.detailItem}>
                  <span style={styles.detailLabel}>🏷️ Type:</span>
                  <span style={styles.detailValue}>{plant.plantType}</span>
                </div>
              )}
              {plant.wateringFrequency && (
                <div style={styles.detailItem}>
                  <span style={styles.detailLabel}>💧 Watering:</span>
                  <span style={styles.detailValue}>Every {plant.wateringFrequency} days</span>
                </div>
              )}
              {plant.notes && (
                <div style={styles.notesSection}>
                  <span style={styles.detailLabel}>📝 Notes:</span>
                  <p style={styles.notesText}>{plant.notes}</p>
                </div>
              )}
            </div>
          </div>
          
          <div style={styles.cardFooter}>
            <span style={styles.addedDate}>
              Added {new Date(plant.createdAt).toLocaleDateString()}
            </span>
            <div style={styles.cardActions}>
              <button 
                onClick={() => handleEdit(plant)}
                className="btn-outline" 
                style={styles.editBtn}
              >
                ✏️ Edit
              </button>
              <button 
                onClick={() => handleDelete(plant.id)}
                style={styles.deleteBtn}
              >
                🗑️ Delete
              </button>
            </div>
          </div>
            </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
    gap: '1.5rem',
    marginTop: '1rem'
  },
  card: {
    backgroundColor: 'white',
    borderRadius: '16px',
    padding: '0',
    boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
    border: '1px solid rgba(76, 175, 80, 0.15)',
    overflow: 'hidden',
    transition: '0.3s ease-in-out'
  },
  cardHeader: {
    background: 'linear-gradient(135deg, #E8F5E8 0%, #F1F8E9 100%)',
    padding: '1.5rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid rgba(76, 175, 80, 0.1)'
  },
  plantIcon: {
    fontSize: '2rem'
  },
  healthBadge: {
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
  plantName: {
    margin: '0 0 1rem 0',
    color: '#2E7D32',
    fontFamily: 'Poppins, sans-serif',
    fontWeight: '600',
    fontSize: '1.3rem'
  },
  plantDetails: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem'
  },
  detailItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  },
  detailLabel: {
    fontSize: '0.9rem',
    fontWeight: '500',
    color: '#6C757D',
    minWidth: '100px'
  },
  detailValue: {
    fontSize: '0.9rem',
    color: '#495057',
    fontWeight: '400'
  },
  notesSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    marginTop: '0.5rem'
  },
  notesText: {
    fontSize: '0.85rem',
    color: '#6C757D',
    fontStyle: 'italic',
    margin: 0,
    padding: '0.5rem',
    backgroundColor: '#F8F9FA',
    borderRadius: '8px',
    borderLeft: '3px solid #4CAF50'
  },
  cardFooter: {
    padding: '1rem 1.5rem',
    backgroundColor: '#F8F9FA',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTop: '1px solid rgba(76, 175, 80, 0.1)'
  },
  addedDate: {
    fontSize: '0.8rem',
    color: '#6C757D'
  },
  cardActions: {
    display: 'flex',
    gap: '0.5rem'
  },
  editBtn: {
    padding: '0.5rem 1rem',
    fontSize: '0.8rem',
    borderRadius: '6px'
  },
  deleteBtn: {
    padding: '0.5rem 1rem',
    backgroundColor: '#DC3545',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '0.8rem',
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
  },
  resultsInfo: {
    fontSize: '0.9rem',
    color: '#6C757D',
    marginBottom: '1rem',
    fontFamily: 'Inter, sans-serif'
  }
};

export default PlantList;