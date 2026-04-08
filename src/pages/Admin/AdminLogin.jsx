import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Admin.css';

const AdminLogin = () => {
  const [creds, setCreds] = useState({ user: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (creds.user === 'jkuser' && creds.password === 'jkuseradmin@123') {
      localStorage.setItem('adminAuth', 'true');
      navigate('/admin/dashboard');
    } else {
      setError('Invalid credentials. Please check your username and password.');
    }
  };

  return (
    <div className="admin-container">
      <div className="login-form admin-glass reveal">
        <h2 className="section-title">Admin <span className="gradient-text">Portal</span></h2>
        <p style={{marginBottom: '30px', color: 'rgba(255,255,255,0.6)'}}>Secure access for JournyRouters management.</p>
        
        <form onSubmit={handleLogin}>
          <div className="admin-form-group">
            <label>Username</label>
            <input 
              type="text" 
              value={creds.user} 
              onChange={(e) => setCreds({...creds, user: e.target.value})}
              placeholder="Enter username"
              required
            />
          </div>
          <div className="admin-form-group">
            <label>Password</label>
            <input 
              type="password" 
              value={creds.password} 
              onChange={(e) => setCreds({...creds, password: e.target.value})}
              placeholder="Enter password"
              required
            />
          </div>
          
          {error && <p style={{color: '#ff4d4d', fontSize: '0.9rem', marginBottom: '20px'}}>{error}</p>}
          
          <button type="submit" className="btn-primary" style={{width: '100%'}}>
            Login Securely
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
