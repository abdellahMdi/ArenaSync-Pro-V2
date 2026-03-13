import React from 'react';

const Navigation = ({ activePage, onPageChange }) => {
  return (
    <div className="nav-bar">
      <button 
        className={`nav-item ${activePage === 'home' ? 'active' : ''}`}
        onClick={() => onPageChange('home')}
      >
        <i className="fas fa-home"></i>
        <span>Home</span>
      </button>
      <button 
        className={`nav-item ${activePage === 'details' ? 'active' : ''}`}
        onClick={() => onPageChange('details')}
      >
        <i className="fas fa-trophy"></i>
        <span>Tournament</span>
      </button>
      <button className="nav-item">
        <i className="fas fa-user"></i>
        <span>Profile</span>
      </button>
    </div>
  );
};

export default Navigation;