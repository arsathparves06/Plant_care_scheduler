import React, { useState } from 'react';

const PlantSearch = ({ onSearch, onFilter }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch(value);
  };

  const handleTypeFilter = (e) => {
    const value = e.target.value;
    setSelectedType(value);
    onFilter({ type: value, status: selectedStatus });
  };

  const handleStatusFilter = (e) => {
    const value = e.target.value;
    setSelectedStatus(value);
    onFilter({ type: selectedType, status: value });
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedType('');
    setSelectedStatus('');
    onSearch('');
    onFilter({ type: '', status: '' });
  };

  return (
    <div style={styles.container}>
      <div style={styles.searchRow}>
        <div style={styles.searchBox}>
          <span style={styles.searchIcon}>🔍</span>
          <input
            type="text"
            placeholder="Search plants by name, species, or location..."
            value={searchTerm}
            onChange={handleSearchChange}
            style={styles.searchInput}
          />
          {searchTerm && (
            <button onClick={() => handleSearchChange({ target: { value: '' } })} style={styles.clearBtn}>
              ✕
            </button>
          )}
        </div>
      </div>
      
      <div style={styles.filterRow}>
        <select value={selectedType} onChange={handleTypeFilter} style={styles.select}>
          <option value="">All Types</option>
          <option value="INDOOR">🏠 Indoor</option>
          <option value="OUTDOOR">🌳 Outdoor</option>
          <option value="SUCCULENT">🌵 Succulent</option>
          <option value="HERB">🌿 Herb</option>
          <option value="FLOWERING">🌸 Flowering</option>
        </select>
        
        <select value={selectedStatus} onChange={handleStatusFilter} style={styles.select}>
          <option value="">All Status</option>
          <option value="EXCELLENT">💚 Excellent</option>
          <option value="GOOD">💛 Good</option>
          <option value="FAIR">🧡 Fair</option>
          <option value="POOR">❤️ Poor</option>
          <option value="CRITICAL">💔 Critical</option>
        </select>
        
        {(searchTerm || selectedType || selectedStatus) && (
          <button onClick={clearFilters} style={styles.clearAllBtn}>
            Clear All
          </button>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: 'white',
    padding: '1.5rem',
    borderRadius: '12px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.08)',
    marginBottom: '1.5rem',
    border: '1px solid rgba(76, 175, 80, 0.1)'
  },
  searchRow: {
    marginBottom: '1rem'
  },
  searchBox: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center'
  },
  searchIcon: {
    position: 'absolute',
    left: '1rem',
    fontSize: '1.1rem',
    color: '#6C757D',
    zIndex: 1
  },
  searchInput: {
    width: '100%',
    padding: '0.75rem 1rem 0.75rem 3rem',
    border: '2px solid #E9ECEF',
    borderRadius: '8px',
    fontSize: '1rem',
    fontFamily: 'Inter, sans-serif',
    transition: '0.3s ease-in-out',
    outline: 'none'
  },
  clearBtn: {
    position: 'absolute',
    right: '1rem',
    background: 'none',
    border: 'none',
    fontSize: '1.2rem',
    color: '#6C757D',
    cursor: 'pointer',
    padding: '0.25rem'
  },
  filterRow: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'center',
    flexWrap: 'wrap'
  },
  select: {
    padding: '0.5rem 1rem',
    border: '2px solid #E9ECEF',
    borderRadius: '6px',
    fontSize: '0.9rem',
    fontFamily: 'Inter, sans-serif',
    backgroundColor: 'white',
    cursor: 'pointer',
    outline: 'none',
    minWidth: '140px'
  },
  clearAllBtn: {
    padding: '0.5rem 1rem',
    backgroundColor: '#FF8A65',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '0.9rem',
    fontFamily: 'Poppins, sans-serif',
    fontWeight: '500',
    cursor: 'pointer',
    transition: '0.3s ease-in-out'
  }
};

export default PlantSearch;