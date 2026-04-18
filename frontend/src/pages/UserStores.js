import React, { useState, useEffect } from 'react';
import { userAPI } from '../services/api';
import StoreCard from '../components/StoreCard';
import './UserStores.css';

const UserStores = () => {
  const ratingLabels = {
    1: 'Poor',
    2: 'Fair',
    3: 'Good',
    4: 'Very Good',
    5: 'Excellent',
  };

  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('ASC');
  const [selectedStore, setSelectedStore] = useState(null);
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState('');
  const [submittingRating, setSubmittingRating] = useState(false);

  useEffect(() => {
    fetchStores();
  }, [searchQuery, sortBy, sortOrder]);

  const fetchStores = async () => {
    try {
      setLoading(true);
      const response = await userAPI.getAllStores({
        search: searchQuery,
        sortBy,
        sortOrder,
      });
      setStores(response.data.stores);
    } catch (err) {
      setError('Failed to fetch stores');
    } finally {
      setLoading(false);
    }
  };

  const handleViewStore = async (storeId) => {
    try {
      const response = await userAPI.getStoreDetails(storeId);
      setSelectedStore(response.data);
      setRating(Number(response.data.userRating?.rating || 5));
      setReview(response.data.userRating?.review || '');
    } catch (err) {
      setError('Failed to fetch store details');
    }
  };

  const handleSubmitRating = async (e) => {
    e.preventDefault();
    setSubmittingRating(true);

    try {
      await userAPI.submitRating({
        store_id: selectedStore.store.id,
        rating: parseInt(rating, 10),
        review,
      });
      setSelectedStore(null);
      fetchStores();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit rating');
    } finally {
      setSubmittingRating(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading stores...</div>;
  }

  const ratingDistribution = selectedStore
    ? [5, 4, 3, 2, 1].map((value) => {
        const count = selectedStore.ratings.filter((r) => Number(r.rating) === value).length;
        const total = selectedStore.totalRatings || 0;
        const percent = total ? (count / total) * 100 : 0;
        return { value, count, percent };
      })
    : [];

  return (
    <div className="user-stores">
      <div className="browse-header">
        <h1>Stores for You</h1>
        <p>Compare ratings, check reviews, and pick the best store nearby.</p>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="filters">
        <input
          type="text"
          placeholder="Search stores by name or address..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="sort-select">
          <option value="name">Sort by Name</option>
          <option value="createdAt">Sort by Date</option>
          <option value="address">Sort by Address</option>
        </select>
        <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} className="sort-select">
          <option value="ASC">Ascending</option>
          <option value="DESC">Descending</option>
        </select>
      </div>

      {!selectedStore && (
        <div className="results-summary">
          <span className="results-pill">{stores.length} stores found</span>
          <span className="results-sort">Sorted by {sortBy}</span>
        </div>
      )}

      {selectedStore ? (
        <div className="store-detail-modal">
          <div className="modal-content">
            <button className="close-btn" onClick={() => setSelectedStore(null)}>
              ✕
            </button>

            <div className="modal-header">
              <h2>{selectedStore.store.name}</h2>
              <p className="address">📍 {selectedStore.store.address}</p>
              <p className="owner">Seller: {selectedStore.store.owner?.name}</p>
            </div>

            <div className="ratings-info">
              <div className="avg-rating-card">
                <div className="avg-rating-pill">
                  {Number(selectedStore.avgRating || 0).toFixed(1)} ★
                </div>
                <p>{selectedStore.totalRatings} ratings</p>
              </div>

              <div className="rating-bars">
                {ratingDistribution.map((item) => (
                  <div key={item.value} className="bar-row">
                    <span className="bar-label">{item.value} ★</span>
                    <div className="bar-track">
                      <div className="bar-fill" style={{ width: `${item.percent}%` }} />
                    </div>
                    <span className="bar-count">{item.count}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="review-layout">
              <div className="all-ratings">
                <h4>Customer Reviews</h4>
                {selectedStore.ratings.length === 0 ? (
                  <p className="no-review-text">No ratings yet</p>
                ) : (
                  <div className="ratings-list">
                    {selectedStore.ratings.map((r) => (
                      <div key={r.id} className="rating-item">
                        <div className="rating-header">
                          <span className="rating-pill">{r.rating} ★</span>
                          <strong>{r.user?.name}</strong>
                        </div>
                        {r.review && <p className="review">{r.review}</p>}
                        <p className="review-date">
                          {new Date(r.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <form className="rating-form" onSubmit={handleSubmitRating}>
                <h4>Rate this Store</h4>
                <div className="form-group">
                  <label>Rating</label>
                  <select value={rating} onChange={(e) => setRating(Number(e.target.value))}>
                    <option value="1">1 - Poor</option>
                    <option value="2">2 - Fair</option>
                    <option value="3">3 - Good</option>
                    <option value="4">4 - Very Good</option>
                    <option value="5">5 - Excellent</option>
                  </select>
                  <p className="rating-value-label">Selected: {rating} ★ ({ratingLabels[rating]})</p>
                </div>

                <div className="form-group">
                  <label>Review (optional)</label>
                  <textarea
                    value={review}
                    onChange={(e) => setReview(e.target.value)}
                    placeholder="Write a review to help other customers"
                    rows="5"
                    maxLength={500}
                  />
                  <p className="review-limit">{review.length}/500</p>
                </div>

                <button type="submit" disabled={submittingRating}>
                  {submittingRating ? 'Submitting...' : 'Submit Rating'}
                </button>
              </form>
            </div>
          </div>
        </div>
      ) : (
        <div className="stores-grid">
          {stores.length === 0 ? (
            <p className="no-stores">No stores found</p>
          ) : (
            stores.map((store) => (
              <StoreCard
                key={store.id}
                store={store}
                onView={() => handleViewStore(store.id)}
              />
            ))
          )}
        </div>
      )}

    </div>
  );
};

export default UserStores;
