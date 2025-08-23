import { useState } from 'react';
import toast from 'react-hot-toast';
import { registerPlayer } from '../api/auth';
import Navbar from './Navbar';
import './Auth.css';

const Register = ({ onSwitchToLogin }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await registerPlayer(formData);
      if (data.token) {
        localStorage.setItem('token', data.token);
        toast.success('Registration successful!');
        setTimeout(() => window.location.reload(), 1000);
      } else {
        toast.error(data.error);
      }
    } catch (error) {
      toast.error('Registration failed');
    }
  };

  return (
    <div>
      <Navbar isAuthenticated={false} onAuthAction={() => {}} />
      <div className="auth-container">
        <div className="auth-card">
        <h1 className="auth-title">Player Register</h1>
        <form onSubmit={handleSubmit} className="auth-form">
          <input
            type="text"
            placeholder="Name"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            className="auth-input"
          />
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            className="auth-input"
            required
          />
          <input
            type="tel"
            placeholder="Phone"
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
            className="auth-input"
          />
          <input
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            className="auth-input"
            required
          />
          <button type="submit" className="auth-button">Register</button>
        </form>
        <p className="auth-switch">
          Already have an account? 
          <span onClick={onSwitchToLogin} className="auth-link">Login</span>
        </p>
        </div>
      </div>
    </div>
  );
};

export default Register;