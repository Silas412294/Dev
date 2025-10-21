import React from 'react';
import '../css/Card.css';

const Card = ({ resource, isBookmarked, toggleBookmark }) => {
  return (
    <div className="card">
      <div className="card-image" style={{ backgroundImage: `url(${resource.image})` }}>
        <button className={`bookmark-button ${isBookmarked ? 'bookmarked' : ''}`} onClick={() => toggleBookmark(resource.id)}>
          {isBookmarked ? '★' : '☆'}
        </button>
      </div>
      <div className="card-content">
        <h3 className="card-title">{resource.title}</h3>
        <p className="card-category">{resource.category}</p>
      </div>
    </div>
  );
};

export default Card;