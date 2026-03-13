import React from 'react';

const SearchBar = ({ onSearch, onFilter }) => {
  return (
    <div className="search-container">
      <input 
        type="text" 
        placeholder="Search" 
        className="search-input"
        onChange={(e) => onSearch?.(e.target.value)}
      />
      <button className="filter-btn" onClick={onFilter}>
        <i className="fas fa-sliders-h"></i>
      </button>
    </div>
  );
};

export default SearchBar;