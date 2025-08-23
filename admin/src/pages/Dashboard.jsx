import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { getAdminDashboard } from '../api/dashboard';
import './Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const data = await getAdminDashboard();
      if (data.totalGames !== undefined) {
        setStats(data);
      } else {
        toast.error(data.error || 'Failed to fetch dashboard stats');
      }
    } catch (error) {
      toast.error('Failed to fetch dashboard stats');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="dashboard-loading">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Admin Dashboard</h1>
        <p className="dashboard-subtitle">Overview of your gaming platform</p>
      </div>
      
      {stats && (
        <div className="stats-grid">
          <div className="stat-card games">
            <div className="stat-icon">🎮</div>
            <h3 className="stat-number">{stats.totalGames}</h3>
            <p className="stat-label">Total Games</p>
            <p className="stat-description">Available game types</p>
          </div>
          
          <div className="stat-card products">
            <div className="stat-icon">📦</div>
            <h3 className="stat-number">{stats.totalProducts}</h3>
            <p className="stat-label">Total Products</p>
            <p className="stat-description">Active game products</p>
          </div>
          
          <div className="stat-card users">
            <div className="stat-icon">👥</div>
            <h3 className="stat-number">{stats.totalUsers}</h3>
            <p className="stat-label">Total Users</p>
            <p className="stat-description">Players and admins</p>
          </div>
          
          <div className="stat-card players">
            <div className="stat-icon">🎯</div>
            <h3 className="stat-number">{stats.totalPlayers}</h3>
            <p className="stat-label">Active Players</p>
            <p className="stat-description">Registered players</p>
          </div>
        </div>
      )}
      
      <div className="welcome-section">
        <h2 className="welcome-title">Welcome to GameHub Admin</h2>
        <p className="welcome-text">
          Manage your gaming platform efficiently with our comprehensive admin tools.
        </p>
        <p className="welcome-text">
          Use the sidebar navigation to access games, products, and other management features.
        </p>
        
        <div className="quick-actions">
          <button className="action-btn" onClick={() => navigate('/games')}>Create New Game</button>
          <button className="action-btn secondary">View Reports</button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;