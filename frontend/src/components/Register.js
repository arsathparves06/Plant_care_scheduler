import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { theme } from '../styles/theme';

const Register = ({ onToggle }) => {
  const [userData, setUserData] = useState({
    username: '',
    email: '',
    password: '',
    role: 'STANDARD'
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { register } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await register(userData);
    if (result.success) {
      setSuccess('Registration successful! Please login.');
      setError('');
    } else {
      setError(result.error);
      setSuccess('');
    }
  };

  const handleChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
  };

  return (
    <div style={styles.container}>
      <div style={styles.registerCard} className="fade-in">
        <div style={styles.header}>
          <div style={styles.logo}>🌱</div>
          <h1 style={styles.appTitle}>Join PlantCare Pro</h1>
          <p style={styles.subtitle}>Start your plant care journey</p>
        </div>
        
        <form onSubmit={handleSubmit} style={styles.form}>
          <h2 style={styles.title}>Create Account</h2>
          {error && <div style={styles.error}>⚠️ {error}</div>}
          {success && <div style={styles.success}>✅ {success}</div>}
          
          <div style={styles.inputGroup}>
            <label style={styles.label}>👤 Username</label>
            <input
              type="text"
              name="username"
              placeholder="Choose a username"
              value={userData.username}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
          
          <div style={styles.inputGroup}>
            <label style={styles.label}>📧 Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={userData.email}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
          
          <div style={styles.inputGroup}>
            <label style={styles.label}>🔒 Password</label>
            <input
              type="password"
              name="password"
              placeholder="Create a password"
              value={userData.password}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
          
          <div style={styles.inputGroup}>
            <label style={styles.label}>🏆 Account Type</label>
            <select
              name="role"
              value={userData.role}
              onChange={handleChange}
              className="form-input"
            >
              <option value="STANDARD">🌱 Standard - Basic Features</option>
              <option value="PREMIUM">⭐ Premium - Advanced Features</option>
              <option value="SPECIALIST">👨‍🔬 Specialist - Expert Tools</option>
            </select>
          </div>
          
          <button type="submit" className="btn-primary" style={styles.button}>
            🌿 Create My Garden Account
          </button>
          
          <div style={styles.divider}>
            <span style={styles.dividerText}>Already growing with us?</span>
          </div>
          
          <button 
            type="button" 
            onClick={onToggle} 
            className="btn-outline" 
            style={styles.loginBtn}
          >
            🚪 Sign In Instead
          </button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #E8F5E8 0%, #F1F8E9 100%)',
    padding: '2rem'
  },
  registerCard: {
    backgroundColor: 'white',
    borderRadius: '20px',
    boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
    width: '100%',
    maxWidth: '500px',
    overflow: 'hidden',
    border: '1px solid rgba(76, 175, 80, 0.2)'
  },
  header: {
    background: 'linear-gradient(135deg, #2E7D32 0%, #4CAF50 100%)',
    color: 'white',
    padding: '3rem 2rem 2rem 2rem',
    textAlign: 'center'
  },
  logo: {
    fontSize: '4rem',
    marginBottom: '1rem'
  },
  appTitle: {
    fontFamily: 'Poppins, sans-serif',
    fontWeight: '700',
    fontSize: '2rem',
    margin: '0 0 0.5rem 0'
  },
  subtitle: {
    fontSize: '1rem',
    opacity: 0.9,
    margin: 0,
    fontWeight: '300'
  },
  form: {
    padding: '2.5rem'
  },
  title: {
    textAlign: 'center',
    marginBottom: '2rem',
    color: '#2E7D32',
    fontFamily: 'Poppins, sans-serif',
    fontWeight: '600',
    fontSize: '1.5rem'
  },
  inputGroup: {
    marginBottom: '1.5rem'
  },
  label: {
    display: 'block',
    marginBottom: '0.5rem',
    color: '#495057',
    fontWeight: '500',
    fontSize: '0.9rem'
  },
  button: {
    width: '100%',
    padding: '1rem',
    fontSize: '1rem',
    fontWeight: '600',
    marginBottom: '1.5rem'
  },
  loginBtn: {
    width: '100%',
    padding: '1rem',
    fontSize: '1rem',
    fontWeight: '600'
  },
  error: {
    color: '#DC3545',
    marginBottom: '1.5rem',
    textAlign: 'center',
    padding: '1rem',
    backgroundColor: '#F8D7DA',
    borderRadius: '8px',
    border: '1px solid #F5C6CB',
    fontSize: '0.9rem'
  },
  success: {
    color: '#155724',
    marginBottom: '1.5rem',
    textAlign: 'center',
    padding: '1rem',
    backgroundColor: '#D4EDDA',
    borderRadius: '8px',
    border: '1px solid #C3E6CB',
    fontSize: '0.9rem'
  },
  divider: {
    textAlign: 'center',
    margin: '1.5rem 0',
    position: 'relative'
  },
  dividerText: {
    backgroundColor: 'white',
    padding: '0 1rem',
    color: '#6C757D',
    fontSize: '0.9rem',
    position: 'relative',
    zIndex: 1
  }
};

export default Register;