import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { theme } from '../styles/theme';

const Login = ({ onToggle }) => {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await login(credentials);
    if (!result.success) {
      setError(result.error);
    }
  };

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  return (
    <div style={styles.container}>
      <div style={styles.loginCard} className="fade-in">
        <div style={styles.header}>
          <div style={styles.logo}>🌱</div>
          <h1 style={styles.appTitle}>PlantCare Pro</h1>
          <p style={styles.subtitle}>Welcome back to your garden</p>
        </div>
        
        <form onSubmit={handleSubmit} style={styles.form}>
          <h2 style={styles.title}>Sign In</h2>
          {error && <div style={styles.error}>⚠️ {error}</div>}
          
          <div style={styles.inputGroup}>
            <label style={styles.label}>👤 Username</label>
            <input
              type="text"
              name="username"
              placeholder="Enter your username"
              value={credentials.username}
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
              placeholder="Enter your password"
              value={credentials.password}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
          
          <button type="submit" className="btn-primary" style={styles.button}>
            🌿 Sign In to Garden
          </button>
          
          <div style={styles.divider}>
            <span style={styles.dividerText}>New to PlantCare?</span>
          </div>
          
          <button 
            type="button" 
            onClick={onToggle} 
            className="btn-outline" 
            style={styles.registerBtn}
          >
            🌱 Create Account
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
  loginCard: {
    backgroundColor: 'white',
    borderRadius: '20px',
    boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
    width: '100%',
    maxWidth: '450px',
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
  registerBtn: {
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

export default Login;