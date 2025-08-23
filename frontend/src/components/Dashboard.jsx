import { useState } from 'react';
import Navbar from './Navbar';
import Games from './Games';
import Profile from './Profile';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const [currentView, setCurrentView] = useState('dashboard');

  const handleAuthAction = (action) => {
    switch (action) {
      case 'logout':
        localStorage.removeItem('token');
        toast.success('Logged out successfully');
        setTimeout(() => window.location.reload(), 1000);
        break;
      case 'profile':
        setCurrentView('profile');
        toast.success('Profile section');
        break;
      case 'games':
        setCurrentView('games');
        toast.success('Games section');
        break;
      default:
        break;
    }
  };

  const renderContent = () => {
    switch (currentView) {
      case 'profile':
        return <Profile />;
      case 'games':
        return <Games />;
      default:
        // return (
        //   <div>
        //     <h2 style={{ color: 'var(--color-heading)', marginBottom: '16px' }}>Dashboard</h2>
        //     <p>Welcome to the player dashboard!</p>
        //     <p>Use the menu to navigate to different sections.</p>
        //   </div>
        // );
        return <Games />;
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <Navbar isAuthenticated={true} onAuthAction={handleAuthAction} />
      <div style={{ 
        paddingTop: '80px',
        padding: '80px 20px 20px',
        color: 'var(--color-text)'
      }}>
        <div style={{ 
          maxWidth: '800px', 
          margin: '0 auto',
          background: 'var(--bg-light)',
          padding: '24px',
          borderRadius: '12px'
        }}>
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;