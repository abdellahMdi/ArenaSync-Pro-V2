import React from 'react';
import SearchBar from './SearchBar';
import TournamentCard from './TournamentCard';
import { tournamentData } from '../data/tournamentDB';

const HomePage = ({ onTournamentClick, onSearch, onFilter, searchTerm }) => {
  // Filter tournaments based on search term
  const filteredTournaments = tournamentData.filter(tournament => 
    tournament.title.toLowerCase().includes(searchTerm?.toLowerCase() || '') ||
    tournament.sport?.toLowerCase().includes(searchTerm?.toLowerCase() || '') ||
    tournament.description?.toLowerCase().includes(searchTerm?.toLowerCase() || '')
  );

  return (
    <div className="home-container">
      {/* Header Section */}
      <div className="header-section">
        <div className="greeting">
          <h1>Good Morning,<br />Samuel Walker!</h1>
          <div className="header-icons">
            <div className="notification-icon">
              <i className="fas fa-bell"></i>
            </div>
            <div className="profile-avatar">
              <img src="https://i.pravatar.cc/150?u=samuel" alt="Profile" />
            </div>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <SearchBar onSearch={onSearch} onFilter={onFilter} />

      {/* Tournaments Section */}
      <div className="tournaments-section">
        {filteredTournaments.length > 0 ? (
          filteredTournaments.map(tournament => (
            <TournamentCard 
              key={tournament.id}
              tournament={tournament}
              onClick={onTournamentClick}
            />
          ))
        ) : (
          <div className="no-results">
            <p>No tournaments found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;