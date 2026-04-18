import React, { useState, useEffect } from 'react';
import { storeOwnerAPI } from '../services/api';
import './StoreOwnerDashboard.css';

const StoreOwnerDashboard = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedStore, setSelectedStore] = useState(null);
  const [storeRatings, setStoreRatings] = useState(null);
  const [loadingRatings, setLoadingRatings] = useState(false);
  const [storeSortBy, setStoreSortBy] = useState('name');
  const [storeSortOrder, setStoreSortOrder] = useState('ASC');
  const [ratingSortBy, setRatingSortBy] = useState('rating');
  const [ratingSortOrder, setRatingSortOrder] = useState('DESC');

  useEffect(() => {
    fetchMyStores();
  }, [storeSortBy, storeSortOrder]);

  const fetchMyStores = async () => {
    try {
      setLoading(true);
      const response = await storeOwnerAPI.getMyStores({
        sortBy: storeSortBy,
        sortOrder: storeSortOrder,
      });
      setStores(response.data.stores);
    } catch (err) {
      setError('Failed to fetch stores');
    } finally {
      setLoading(false);
    }
  };

  const handleViewRatings = async (storeId) => {
    try {
      setLoadingRatings(true);
      const response = await storeOwnerAPI.getStoreRatings(storeId, {
        sortBy: ratingSortBy,
        sortOrder: ratingSortOrder,
      });
      setStoreRatings(response.data);
      setSelectedStore(stores.find((s) => s.id === storeId));
    } catch (err) {
      setError('Failed to fetch ratings');
    } finally {
      setLoadingRatings(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading your stores...</div>;
  }

  return (
    <div className="store-owner-dashboard">
      <h1>My Stores</h1>

      <div className="filters">
        <select value={storeSortBy} onChange={(e) => setStoreSortBy(e.target.value)} className="sort-select">
          <option value="name">Sort Stores: Name</option>
          <option value="address">Sort Stores: Address</option>
          <option value="createdAt">Sort Stores: Created Date</option>
        </select>
        <select value={storeSortOrder} onChange={(e) => setStoreSortOrder(e.target.value)} className="sort-select">
          <option value="ASC">Ascending</option>
          <option value="DESC">Descending</option>
        </select>
      </div>

      {error && <div className="error-message">{error}</div>}

      {storeRatings ? (
        <div className="ratings-view">
          <button className="back-btn" onClick={() => setStoreRatings(null)}>
            ← Back to Stores
          </button>

          <div className="store-info">
            <h2>{selectedStore.name}</h2>
            <p className="address">📍 {selectedStore.address}</p>
            <div className="rating-summary">
              <div className="summary-stat">
                <h3>{storeRatings.avgRating}/5</h3>
                <p>Average Rating</p>
              </div>
              <div className="summary-stat">
                <h3>{storeRatings.totalRatings}</h3>
                <p>Total Ratings</p>
              </div>
            </div>
          </div>

          {loadingRatings ? (
            <div className="loading">Loading ratings...</div>
          ) : storeRatings.ratings.length === 0 ? (
            <p className="no-ratings">No ratings yet</p>
          ) : (
            <div className="ratings-container">
              <h3>Customer Ratings</h3>
              <div className="filters">
                <select value={ratingSortBy} onChange={(e) => setRatingSortBy(e.target.value)} className="sort-select">
                  <option value="rating">Sort Ratings: Score</option>
                  <option value="createdAt">Sort Ratings: Date</option>
                </select>
                <select value={ratingSortOrder} onChange={(e) => setRatingSortOrder(e.target.value)} className="sort-select">
                  <option value="DESC">Descending</option>
                  <option value="ASC">Ascending</option>
                </select>
                <button
                  className="view-ratings-btn"
                  onClick={() => handleViewRatings(selectedStore.id)}
                >
                  Apply Sort
                </button>
              </div>
              <div className="ratings-list">
                {storeRatings.ratings.map((rating) => (
                  <div key={rating.id} className="rating-card">
                    <div className="rating-header">
                      <h4>{rating.user?.name}</h4>
                      <div className="rating-stars">
                        {'⭐'.repeat(rating.rating)} {rating.rating}/5
                      </div>
                    </div>
                    <p className="email">{rating.user?.email}</p>
                    {rating.review && <p className="review">{rating.review}</p>}
                    <p className="date">
                      {new Date(rating.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="stores-list">
          {stores.length === 0 ? (
            <p className="no-stores">You don't have any stores yet</p>
          ) : (
            stores.map((store) => (
              <div key={store.id} className="store-item">
                <div className="store-info-row">
                  <div>
                    <h3>{store.name}</h3>
                    <p className="address">📍 {store.address}</p>
                  </div>
                  <div className="store-stats">
                    <div className="stat">
                      <span className="stat-label">Avg Rating</span>
                      <span className="stat-value">
                        {store.avgRating}/5 ⭐
                      </span>
                    </div>
                    <div className="stat">
                      <span className="stat-label">Total Ratings</span>
                      <span className="stat-value">{store.totalRatings}</span>
                    </div>
                  </div>
                </div>
                <button
                  className="view-ratings-btn"
                  onClick={() => handleViewRatings(store.id)}
                >
                  View Ratings ({store.ratings?.length || 0})
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default StoreOwnerDashboard;
