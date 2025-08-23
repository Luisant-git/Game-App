import { useState } from 'react';
import toast from 'react-hot-toast';
import { loginPlayer } from '../api/auth';
import Navbar from './Navbar';
import './Auth.css';

const Login = ({ onSwitchToRegister }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await loginPlayer(formData);
      if (data.token) {
        localStorage.setItem('token', data.token);
        toast.success('Login successful!');
        setTimeout(() => window.location.reload(), 1000);
      } else {
        toast.error(data.error);
      }
    } catch (error) {
      toast.error('Login failed');
    }
  };

  return (
    <div>
      <Navbar isAuthenticated={false} onAuthAction={() => {}} />
      <div className="auth-container">
        <div className="auth-card">
        <h1 className="auth-title">Player Login</h1>
        <form onSubmit={handleSubmit} className="auth-form">
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            className="auth-input"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            className="auth-input"
            required
          />
          <button type="submit" className="auth-button">Login</button>
        </form>
        <p className="auth-switch">
          Don't have an account? 
          <span onClick={onSwitchToRegister} className="auth-link">Register</span>
        </p>
        </div>
      </div>
    </div>
  );
};

export default Login;