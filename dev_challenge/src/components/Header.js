import React from 'react';
import '../css/Header.css';

const Header = ({ filter, setFilter, toggleDarkMode }) => {
  const categories = ['All', 'Category A', 'Category B'];

  return (
    <header className="header">
      <div className="filter-buttons">
        {categories.map(category => (
          <button
            key={category}
            className={`filter-button ${filter === category ? 'active' : ''}`}
            onClick={() => setFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <button className="dark-mode-toggle" onClick={toggleDarkMode}>
        Toggle Dark Mode
      </button>
    </header>
  );
};

export default Header;