import React, { useState, useEffect } from 'react';
import ParticipantCard from './ParticipantCard';

const DetailsPage = ({ tournament, onBack }) => {
  const [activeTab, setActiveTab] = useState('participants');
  const [participants, setParticipants] = useState(tournament?.participants || []);
  const [isRegistered, setIsRegistered] = useState(false);
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    status: 'Pending',
  });

  useEffect(() => {
    setParticipants(tournament?.participants || []);
    setIsRegistered(false);
    setShowRegistrationForm(false);
    setFormData({
      name: '',
      status: 'Pending',
    });
  }, [tournament]);

  if (!tournament) {
    return <div>Loading...</div>;
  }

  const getSportIcon = (sport) => {
    switch(sport?.toLowerCase()) {
      case 'basketball':
        return 'fas fa-basketball';
      case 'boxing':
        return 'fas fa-fist-raised';
      default:
        return 'fas fa-badminton';
    }
  };

  const handleRegisterClick = () => {
    setShowRegistrationForm(true);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.status) {
      return;
    }

    const selfParticipantId = 'self-participant';

    setParticipants((prev) => {
      const exists = prev.some((p) => p.id === selfParticipantId);
      if (exists) return prev;
      return [
        ...prev,
        {
          id: selfParticipantId,
          name: formData.name,
          status: formData.status,
        },
      ];
    });

    setIsRegistered(true);
    setShowRegistrationForm(false);
  };

  const handleUnsubscribe = () => {
    const selfParticipantId = 'self-participant';
    setParticipants((prev) => prev.filter((p) => p.id !== selfParticipantId));
    setIsRegistered(false);
  };

  return (
    <div className="details-container">
      {/* Back and Title */}
      <div className="details-header">
        <button className="back-btn" onClick={onBack}>
          <i className="fas fa-chevron-left"></i>
        </button>
        <h2>Tournament</h2>
        <div className="spacer"></div>
      </div>

      {/* Tournament Header Info */}
      <div className="tournament-hero">
        <div className="tournament-badge-hero">
          <i className={getSportIcon(tournament.sport)}></i>
        </div>
        <div className="tournament-info-hero">
          <h2>{tournament.title}</h2>
          <span className={`status-badge ${tournament.status?.toLowerCase().replace(' ', '-')}`}>
            {tournament.status}
          </span>
        </div>
        <button className="share-btn">
          <i className="fas fa-share-alt"></i>
        </button>
        <button
          className={`register-btn ${isRegistered ? 'registered' : ''}`}
          onClick={isRegistered ? handleUnsubscribe : handleRegisterClick}
        >
          {isRegistered ? 'Unsubscribe' : 'Register'}
        </button>
      </div>

      {/* Tournament Details */}
      <div className="tournament-details-info">
        <div className="detail-item">
          <i className="fas fa-users"></i>
          <span>{tournament.participantsCount} • {tournament.type}</span>
        </div>
        <div className="detail-item">
          <i className="fas fa-trophy"></i>
          <span>{tournament.format}</span>
        </div>
        <div className="detail-item">
          <i className="fas fa-calendar"></i>
          <span>{tournament.date}</span>
        </div>
        <div className="detail-item">
          <i className="fas fa-map-marker-alt"></i>
          <span>{tournament.location}</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs-section">
        <button 
          className={`tab-btn ${activeTab === 'info' ? 'active' : ''}`}
          onClick={() => setActiveTab('info')}
        >
          Info
        </button>
        <button 
          className={`tab-btn ${activeTab === 'participants' ? 'active' : ''}`}
          onClick={() => setActiveTab('participants')}
        >
          Participants ({participants.length})
        </button>
        <button 
          className={`tab-btn ${activeTab === 'bracket' ? 'active' : ''}`}
          onClick={() => setActiveTab('bracket')}
        >
          Bracket
        </button>
      </div>

      {showRegistrationForm && !isRegistered && (
        <div className="registration-card">
          <h3>Register for this tournament</h3>
          <form className="registration-form" onSubmit={handleFormSubmit}>
            <div className="registration-field">
              <label htmlFor="name">Full name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
                value={formData.name}
                onChange={handleFormChange}
                required
              />
            </div>
            <div className="registration-field">
              <label htmlFor="status">Status</label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleFormChange}
                required
              >
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
              </select>
            </div>
            
            <div className="registration-actions">
              <button
                type="button"
                className="registration-cancel"
                onClick={() => setShowRegistrationForm(false)}
              >
                Cancel
              </button>
              <button type="submit" className="registration-submit">
                Confirm registration
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Tab Content */}
      {activeTab === 'info' && (
        <div className="tab-content info-tab">
          <h3>About Tournament</h3>
          <p>{tournament.description}</p>
          <div className="tournament-stats">
            <div className="stat-item">
              <span className="stat-label">Sport:</span>
              <span className="stat-value">{tournament.sport}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Format:</span>
              <span className="stat-value">{tournament.format}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Type:</span>
              <span className="stat-value">{tournament.type}</span>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'participants' && (
        <div className="tab-content active">
          <div className="participants-header">
            <h3>Participants List ({participants.length})</h3>
          </div>
          <div className="participants-grid">
            {participants && participants.length > 0 ? (
              participants.map(participant => (
                <ParticipantCard key={participant.id} participant={participant} />
              ))
            ) : (
              <div className="no-participants">
                <p>No participants yet</p>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'bracket' && (
        <div className="tab-content bracket-tab">
          <div className="coming-soon">
            <i className="fas fa-diagram-project"></i>
            <h3>Bracket Coming Soon</h3>
            <p>The tournament bracket will be available once the tournament starts.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default DetailsPage;