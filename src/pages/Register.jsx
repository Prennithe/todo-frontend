import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Mail, Lock, User, UserPlus, FileDigit, Calendar, GraduationCap } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    Department: '',
    year: '',
    Age: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const payload = {
        username: formData.username,
        email: formData.email,
        password: formData.password,
        dept: formData.Department,
        year: formData.year,
        age: formData.Age
      };
      
      const response = await axios.post('http://localhost:5000/api/auth/register', payload);
      if (response.status === 201) {
        navigate('/login');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="neon-background" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 1, padding: '20px', position: 'relative', overflow: 'hidden' }}>
      {/* Animated Orbs */}
      <div className="neon-orb orb-pink" style={{ left: '10%' }}></div>
      <div className="neon-orb orb-cyan" style={{ top: '10%' }}></div>

      <div className="glass-panel neon-box-glow" style={{ width: '100%', maxWidth: '450px', padding: '40px 30px' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '8px', fontSize: '2rem', fontWeight: 700, textShadow: '0 0 10px rgba(255,255,255,0.3)' }}>Create Account</h2>
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '32px', fontSize: '0.95rem' }}>Join the ultimate Dashboard</p>
        
        <form onSubmit={handleRegister}>
          <div style={{ position: 'relative', marginBottom: '16px' }}>
            <User style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--primary-accent)' }} size={20} />
            <input type="text" name="username" className="modern-input" placeholder="Username" style={{ paddingLeft: '44px' }} value={formData.username} onChange={handleChange} required />
          </div>

          <div style={{ position: 'relative', marginBottom: '16px' }}>
            <Mail style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--secondary-accent)' }} size={20} />
            <input type="email" name="email" className="modern-input" placeholder="Email address" style={{ paddingLeft: '44px' }} value={formData.email} onChange={handleChange} required />
          </div>
          
          <div style={{ position: 'relative', marginBottom: '16px' }}>
            <Lock style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--primary-accent)' }} size={20} />
            <input type="password" name="password" className="modern-input" placeholder="Password" style={{ paddingLeft: '44px' }} value={formData.password} onChange={handleChange} required />
          </div>

          <div style={{ position: 'relative', marginBottom: '16px' }}>
            <GraduationCap style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--secondary-accent)' }} size={20} />
            <input type="text" name="Department" className="modern-input" placeholder="Department" style={{ paddingLeft: '44px' }} value={formData.Department} onChange={handleChange} required />
          </div>

          <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
            <div style={{ position: 'relative', flex: 1 }}>
               <Calendar style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--primary-accent)' }} size={20} />
               <input type="number" name="year" className="modern-input" placeholder="Year" style={{ paddingLeft: '44px' }} value={formData.year} onChange={handleChange} required />
            </div>
            <div style={{ position: 'relative', flex: 1 }}>
               <FileDigit style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--secondary-accent)' }} size={20} />
               <input type="number" name="Age" className="modern-input" placeholder="Age" style={{ paddingLeft: '44px' }} value={formData.Age} onChange={handleChange} required />
            </div>
          </div>
          
          {error && <p className="error-message" style={{marginBottom: '16px'}}>{error}</p>}
          
          <button type="submit" className="modern-button" disabled={loading} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            {loading ? 'Creating...' : (
              <>
                <UserPlus size={20} /><span>Sign Up</span>
              </>
            )}
          </button>
        </form>
        
        <p style={{ textAlign: 'center', marginTop: '24px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--secondary-accent)', textDecoration: 'none', fontWeight: 600, textShadow: '0 0 8px rgba(0,240,255,0.5)' }}>Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
