import React from 'react';
import './StoreCard.css';

const StoreCard = ({ store, onView }) => {
  const avgRating = store.avgRating || 0;

  return (
    <div className="store-card">
      <div className="store-header">
        <h3>{store.name}</h3>
        <div className="rating-badge">
          <span className="rating-number">{Number(avgRating).toFixed(1)} ★</span>
        </div>
      </div>
      <p className="store-address">📍 {store.address}</p>
      {store.owner && <p className="store-owner">Seller: {store.owner.name}</p>}
      <div className="store-stats">
        <span>{store.totalRatings || 0} ratings</span>
      </div>
      <div className="store-stats">
        <span>
          Your Rating: {store.userSubmittedRating ? `${store.userSubmittedRating}/5` : 'Not rated'}
        </span>
      </div>
      <button className="view-btn" onClick={onView}>
        View Details & Rate
      </button>
    </div>
  );
};

export default StoreCard;
