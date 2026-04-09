import React, { useState } from 'react';
import { plantAPI } from '../services/api';
import { theme } from '../styles/theme';

const PlantForm = ({ onClose, onPlantCreated, editPlant = null }) => {
  const [plant, setPlant] = useState(editPlant || {
    name: '',
    species: '',
    location: '',
    notes: '',
    healthStatus: 'GOOD',
    plantType: 'INDOOR',
    wateringFrequency: 7,
    careInstructions: ''
  });
  
  const isEditing = !!editPlant;
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(isEditing ? 'Updating plant:' : 'Creating plant:', plant);
    
    try {
      let response;
      if (isEditing) {
        response = await plantAPI.updatePlant(plant.id, plant);
        console.log('Plant updated successfully:', response.data);
      } else {
        response = await plantAPI.createPlant(plant);
        console.log('Plant created successfully:', response.data);
      }
      onPlantCreated();
    } catch (error) {
      console.error('Error saving plant:', error);
      setError(`Error ${isEditing ? 'updating' : 'creating'} plant: ` + (error.response?.data || error.message));
    }
  };

  const handleChange = (e) => {
    setPlant({ ...plant, [e.target.name]: e.target.value });
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content slide-up" style={styles.modal}>
        <div style={styles.header}>
          <div>
            <h2 style={styles.title}>🌱 {isEditing ? 'Edit Plant' : 'Add New Plant'}</h2>
            <p style={styles.subtitle}>{isEditing ? 'Update your plant information' : 'Add a new member to your garden family'}</p>
          </div>
          <button onClick={onClose} style={styles.closeBtn}>✕</button>
        </div>
        
        <form onSubmit={handleSubmit} style={styles.form}>
          {error && <div style={styles.error}>⚠️ {error}</div>}
          
          <div style={styles.formGrid}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>🌿 Plant Name *</label>
              <input
                type="text"
                name="name"
                placeholder="e.g., Fidget Tree #1, Kitchen Monstera"
                value={plant.name}
                onChange={handleChange}
                className="form-input"
                required
              />
              <small style={styles.hint}>💡 Use unique names like "Living Room Fidget" or "Bedroom Snake Plant"</small>
            </div>
            
            <div style={styles.inputGroup}>
              <label style={styles.label}>🌱 Species</label>
              <input
                type="text"
                name="species"
                placeholder="e.g., Monstera deliciosa"
                value={plant.species}
                onChange={handleChange}
                className="form-input"
              />
            </div>
            
            <div style={styles.inputGroup}>
              <label style={styles.label}>📍 Location *</label>
              <input
                type="text"
                name="location"
                placeholder="e.g., Living Room Window, Kitchen Counter"
                value={plant.location}
                onChange={handleChange}
                className="form-input"
                required
              />
              <small style={styles.hint}>📍 Specify exact location to distinguish identical plants</small>
            </div>
            
            <div style={styles.inputGroup}>
              <label style={styles.label}>🏷️ Plant Type</label>
              <select
                name="plantType"
                value={plant.plantType}
                onChange={handleChange}
                className="form-input"
              >
                <option value="INDOOR">Indoor Plant</option>
                <option value="OUTDOOR">Outdoor Plant</option>
                <option value="SUCCULENT">Succulent</option>
                <option value="HERB">Herb</option>
                <option value="FLOWERING">Flowering Plant</option>
                <option value="FOLIAGE">Foliage Plant</option>
              </select>
            </div>
            
            <div style={styles.inputGroup}>
              <label style={styles.label}>💧 Watering Frequency (days)</label>
              <input
                type="number"
                name="wateringFrequency"
                placeholder="7"
                value={plant.wateringFrequency}
                onChange={handleChange}
                className="form-input"
                min="1"
                max="30"
              />
            </div>
            
            <div style={styles.inputGroup}>
              <label style={styles.label}>❤️ Health Status</label>
              <select
                name="healthStatus"
                value={plant.healthStatus}
                onChange={handleChange}
                className="form-input"
              >
                <option value="EXCELLENT">🌟 Excellent</option>
                <option value="GOOD">✅ Good</option>
                <option value="FAIR">⚠️ Fair</option>
                <option value="POOR">❌ Poor</option>
                <option value="CRITICAL">🚨 Critical</option>
              </select>
            </div>
          </div>
          
          <div style={styles.inputGroup}>
            <label style={styles.label}>📝 Care Instructions</label>
            <textarea
              name="careInstructions"
              placeholder="Special care instructions for this plant..."
              value={plant.careInstructions}
              onChange={handleChange}
              className="form-input"
              style={{minHeight: '80px'}}
            />
          </div>
          
          <div style={styles.inputGroup}>
            <label style={styles.label}>📝 Additional Notes</label>
            <textarea
              name="notes"
              placeholder="e.g., Gift from Mom, Propagated from main plant, Bought at Home Depot..."
              value={plant.notes}
              onChange={handleChange}
              className="form-input"
              style={{minHeight: '60px'}}
            />
            <small style={styles.hint}>📝 Add origin, size, or other distinguishing details</small>
          </div>
          
          <div style={styles.actions}>
            <button type="button" onClick={onClose} className="btn-outline">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              🌱 {isEditing ? 'Update Plant' : 'Add to Garden'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const styles = {
  modal: {
    maxWidth: '600px',
    width: '95%'
  },
  header: {
    background: 'linear-gradient(135deg, #E8F5E8 0%, #F1F8E9 100%)',
    padding: '2rem',
    borderBottom: '1px solid rgba(76, 175, 80, 0.2)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start'
  },
  title: {
    margin: 0,
    color: '#2E7D32',
    fontFamily: 'Poppins, sans-serif',
    fontWeight: '600',
    fontSize: '1.5rem'
  },
  subtitle: {
    margin: '0.5rem 0 0 0',
    color: '#6C757D',
    fontSize: '0.9rem'
  },
  closeBtn: {
    background: 'none',
    border: 'none',
    fontSize: '1.5rem',
    cursor: 'pointer',
    color: '#6C757D',
    padding: '0.5rem',
    borderRadius: '50%',
    transition: '0.3s ease-in-out'
  },
  form: {
    padding: '2rem'
  },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1.5rem',
    marginBottom: '1.5rem'
  },
  inputGroup: {
    marginBottom: '1.5rem'
  },
  label: {
    display: 'block',
    marginBottom: '0.5rem',
    color: '#495057',
    fontWeight: '500',
    fontSize: '0.9rem',
    fontFamily: 'Poppins, sans-serif'
  },
  actions: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'flex-end',
    marginTop: '2rem',
    paddingTop: '1.5rem',
    borderTop: '1px solid #E9ECEF'
  },
  error: {
    color: '#DC3545',
    marginBottom: '1.5rem',
    padding: '1rem',
    backgroundColor: '#F8D7DA',
    borderRadius: '8px',
    border: '1px solid #F5C6CB',
    fontSize: '0.9rem'
  },
  hint: {
    fontSize: '0.75rem',
    color: '#6C757D',
    fontStyle: 'italic',
    marginTop: '0.25rem',
    display: 'block'
  }
};

export default PlantForm;