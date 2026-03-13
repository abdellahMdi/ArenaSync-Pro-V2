import React, { useState } from 'react';
import './App.css';
import Navigation from './Components/Navigation';
import HomePage from './Components/HomePag';
import DetailsPage from './Components/DetailsPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedTournament, setSelectedTournament] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const handlePageChange = (page) => {
    if (page === 'details' && !selectedTournament) {
      setCurrentPage('home');
      return;
    }
    setCurrentPage(page);
  };

  const handleTournamentClick = (tournament) => {
    setSelectedTournament(tournament);
    setCurrentPage('details');
  };

  const handleBack = () => {
    setCurrentPage('home');
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const handleFilter = () => {
    console.log('Filter clicked');
    // Implement filter logic here (could open a modal, etc.)
  };

  return (
    <div className="App">
      {currentPage === 'home' && (
        <HomePage 
          onTournamentClick={handleTournamentClick}
          onSearch={handleSearch}
          onFilter={handleFilter}
          searchTerm={searchTerm}
        />
      )}
      
      {currentPage === 'details' && (
        <DetailsPage 
          tournament={selectedTournament}
          onBack={handleBack}
        />
      )}

      <Navigation activePage={currentPage} onPageChange={handlePageChange} />
    </div>
  );
}

export default App;