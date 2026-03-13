import React from 'react';

const TournamentCard = ({ tournament, onClick }) => {
  const getIconClass = (sport) => {
    switch(sport?.toLowerCase()) {
      case 'basketball':
        return 'fas fa-basketball basketball';
      case 'boxing':
        return 'fas fa-fist-raised';
      default:
        return 'fas fa-badminton';
    }
  };

  return (
    <div className="tournament-card" onClick={() => onClick?.(tournament)}>
      <div className="card-header">
        <div className={`tournament-icon ${tournament.sport?.toLowerCase()}`}>
          <i className={getIconClass(tournament.sport)}></i>
        </div>
        <div className="tournament-title">
          <h3>{tournament.title}</h3>
          <span className={`status-badge ${tournament.status?.toLowerCase().replace(' ', '-')}`}>
            {tournament.status}
          </span>
        </div>
      </div>
      
      {tournament.description && (
        <p className="tournament-description">{tournament.description}</p>
      )}
      
      <div className="tournament-info">
        <div className="info-item">
          <i className="fas fa-users"></i>
          <span>{tournament.participantsCount} • {tournament.type}</span>
        </div>
        <div className="info-item">
          <i className="fas fa-trophy"></i>
          <span>{tournament.format}</span>
        </div>
        <div className="info-item">
          <i className="fas fa-calendar"></i>
          <span>{tournament.date}</span>
        </div>
        <div className="info-item">
          <i className="fas fa-map-marker-alt"></i>
          <span>{tournament.location}</span>
        </div>
      </div>
    </div>
  );
};

export default TournamentCard;