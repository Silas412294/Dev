import React, { useState, useEffect } from 'react';
import './css/App.css';
import Header from './components/Header';
import Card from './components/Card';

const App = () => {
  const [filter, setFilter] = useState('All');
  const [bookmarked, setBookmarked] = useState(() => {
    const savedBookmarks = localStorage.getItem('bookmarked');
    return savedBookmarks ? JSON.parse(savedBookmarks) : [];
  });
  const [darkMode, setDarkMode] = useState(false);

  const resources = [
    { id: 1, title: 'Resource 1', category: 'Category A', image: 'image1.jpg' },
    { id: 2, title: 'Resource 2', category: 'Category B', image: 'image2.jpg' },
    { id: 3, title: 'Resource 3', category: 'Category A', image: 'image3.jpg' },
    // Add more resources as needed
  ];

  const filteredResources = filter === 'All' ? resources : resources.filter(r => r.category === filter);

  const toggleBookmark = (id) => {
    const updatedBookmarks = bookmarked.includes(id)
      ? bookmarked.filter(b => b !== id)
      : [...bookmarked, id];
    setBookmarked(updatedBookmarks);
    localStorage.setItem('bookmarked', JSON.stringify(updatedBookmarks));
  };

  const toggleDarkMode = () => setDarkMode(!darkMode);

  return (
    <div className={`App ${darkMode ? 'dark-mode' : ''}`}>
      <Header filter={filter} setFilter={setFilter} toggleDarkMode={toggleDarkMode} />
      <div className="card-container">
        {filteredResources.map(resource => (
          <Card
            key={resource.id}
            resource={resource}
            isBookmarked={bookmarked.includes(resource.id)}
            toggleBookmark={toggleBookmark}
          />
        ))}
      </div>
    </div>
  );
};

export default App;