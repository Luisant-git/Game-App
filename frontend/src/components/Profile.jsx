import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { getPlayerProfile } from '../api/player';
import './Profile.css';

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const data = await getPlayerProfile();
      if (data.player) {
        setProfile(data.player);
      } else {
        toast.error(data.error || 'Failed to fetch profile');
      }
    } catch (error) {
      toast.error('Failed to fetch profile');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  const formatDateTime = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  if (loading) {
    return <div className="profile-loading">Loading...</div>;
  }

  if (!profile) {
    return <div className="profile-error">Failed to load profile</div>;
  }

  const completedSessions = profile.gameSessions.filter(session => session.completed);
  const totalScore = completedSessions.reduce((sum, session) => sum + (session.score || 0), 0);
  const averageScore = completedSessions.length > 0 ? (totalScore / completedSessions.length).toFixed(1) : 0;

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h2>Player Profile</h2>
      </div>

      <div className="profile-info">
        <div className="info-card">
          <h3>Personal Information</h3>
          <div className="info-grid">
            <div className="info-item">
              <span className="label">Name:</span>
              <span className="value">{profile.name || 'Not provided'}</span>
            </div>
            <div className="info-item">
              <span className="label">Email:</span>
              <span className="value">{profile.email}</span>
            </div>
            <div className="info-item">
              <span className="label">Phone:</span>
              <span className="value">{profile.phone || 'Not provided'}</span>
            </div>
            <div className="info-item">
              <span className="label">Joined:</span>
              <span className="value">{formatDate(profile.createdAt)}</span>
            </div>
          </div>
        </div>

        <div className="stats-card">
          <h3>Game Statistics</h3>
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-number">{profile.registrations.length}</span>
              <span className="stat-label">Registrations</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{completedSessions.length}</span>
              <span className="stat-label">Games Played</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{totalScore}</span>
              <span className="stat-label">Total Score</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{averageScore}</span>
              <span className="stat-label">Average Score</span>
            </div>
          </div>
        </div>
      </div>

      <div className="game-history">
        <h3>Game History</h3>
        <div className="table-container">
          <table className="history-table">
            <thead>
              <tr>
                <th>Game</th>
                <th>Date</th>
                <th>Score</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {profile.gameSessions
                .sort((a, b) => new Date(b.startedAt) - new Date(a.startedAt))
                .slice(0, 5)
                .map((session) => (
                <tr key={session.id}>
                  <td data-label="Game">{session.product.game.name}</td>
                  <td data-label="Date">{formatDateTime(session.startedAt)}</td>
                  <td data-label="Score">
                    <span className={`score ${session.completed ? 'completed' : 'incomplete'}`}>
                      {session.completed ? session.score || 0 : '-'}
                    </span>
                  </td>
                  <td data-label="Status">
                    <span className={`status ${session.completed ? 'completed' : 'incomplete'}`}>
                      {session.completed ? 'Completed' : 'Incomplete'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Profile;