import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Mail, Lock, LogIn } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', {
        email,
        password,
      }, { withCredentials: true });
      if (response.status === 200) {
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="neon-background" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 1, padding: '20px', position: 'relative', overflow: 'hidden' }}>
      {/* Animated Orbs */}
      <div className="neon-orb orb-pink"></div>
      <div className="neon-orb orb-cyan"></div>

      <div className="glass-panel neon-box-glow" style={{ width: '100%', maxWidth: '400px', padding: '40px 30px' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '8px', fontSize: '2rem', fontWeight: 700, textShadow: '0 0 10px rgba(255,255,255,0.3)' }}>Welcome Back</h2>
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '32px', fontSize: '0.95rem' }}>Login to your dynamic Hub</p>
        
        <form onSubmit={handleLogin}>
          <div style={{ position: 'relative', marginBottom: '20px' }}>
            <Mail style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--secondary-accent)' }} size={20} />
            <input 
              type="email" 
              className="modern-input" 
              placeholder="Email address" 
              style={{ paddingLeft: '44px' }}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          <div style={{ position: 'relative', marginBottom: '32px' }}>
            <Lock style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--primary-accent)' }} size={20} />
            <input 
              type="password" 
              className="modern-input" 
              placeholder="Password" 
              style={{ paddingLeft: '44px' }}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          {error && <p className="error-message">{error}</p>}
          
          <button type="submit" className="modern-button" disabled={loading} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            {loading ? 'Entering...' : (
              <>
                <LogIn size={20} /><span>Login</span>
              </>
            )}
          </button>
        </form>
        
        <p style={{ textAlign: 'center', marginTop: '24px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          Don't have an account? <Link to="/register" style={{ color: 'var(--secondary-accent)', textDecoration: 'none', fontWeight: 600, textShadow: '0 0 8px rgba(0,240,255,0.5)' }}>Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
