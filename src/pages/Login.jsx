import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    login();
    // Redirect to contact page after login
    navigate('/contact');
  };

  if (isAuthenticated) {
    return (
      <div className="page-container">
        <h2>You are already logged in.</h2>
        <button onClick={() => navigate('/contact')} className="btn-primary">
          Go to Protected Page
        </button>
      </div>
    );
  }

  return (
    <div className="page-container" style={{ maxWidth: '400px', margin: '40px auto', padding: '40px', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', border: '1px solid var(--border)' }}>
      <h2 style={{ marginBottom: '0.5rem', textAlign: 'center' }}>Welcome Back</h2>
      <p style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '0.875rem' }}>Please enter your credentials to continue</p>

      <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label style={{ fontSize: '0.75rem', fontWeight: '600', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Username</label>
          <input 
            type="text" 
            placeholder="e.g. janesmith" 
            style={{ 
              background: 'var(--bg-main)', 
              border: '1px solid var(--border)', 
              color: 'var(--text-primary)', 
              padding: '0.75rem 1rem', 
              borderRadius: '8px',
              outline: 'none',
              transition: 'var(--transition)'
            }} 
            required 
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label style={{ fontSize: '0.75rem', fontWeight: '600', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Password</label>
          <input 
            type="password" 
            placeholder="••••••••" 
            style={{ 
              background: 'var(--bg-main)', 
              border: '1px solid var(--border)', 
              color: 'var(--text-primary)', 
              padding: '0.75rem 1rem', 
              borderRadius: '8px',
              outline: 'none',
              transition: 'var(--transition)'
            }} 
            required 
          />
        </div>
        <button type="submit" className="btn-primary" style={{ marginTop: '0.5rem' }}>
          Sign In
        </button>
      </form>
    </div>
  );
};

export default Login;
