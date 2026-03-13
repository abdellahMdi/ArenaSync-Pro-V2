import React from 'react';

const DEFAULT_AVATAR =
  'https://i.pravatar.cc/150?img=1';

const ParticipantCard = ({ participant }) => {
  const getStatusIcon = (status) => {
    return status?.toLowerCase() === 'confirmed' 
      ? 'fas fa-check-circle' 
      : 'fas fa-hourglass-half';
  };

  return (
    <div className="participant-card">
      <div className="participant-avatar">
        <img src={participant.avatar || DEFAULT_AVATAR} alt={participant.name} />
      </div>
      <div className="participant-info">
        <h4>{participant.name}</h4>
        <span className={`participant-status ${participant.status?.toLowerCase()}`}>
          <i className={getStatusIcon(participant.status)}></i> {participant.status}
        </span>
      </div>
    </div>
  );
};

export default ParticipantCard;