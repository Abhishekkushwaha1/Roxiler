import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Home.css';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="home">
      <div className="hero">
        <h1>Welcome to StoreRating</h1>
        <p>Discover and rate your favorite stores</p>
      </div>

      {user ? (
        <div className="user-greeting">
          <h2>Hello, {user.name}!</h2>
          <p>Role: <strong>{user.role === 'store_owner' ? 'Store Owner' : user.role === 'admin' ? 'Administrator' : 'Regular User'}</strong></p>
          
          {user.role === 'admin' && (
            <div className="role-info">
              <h3>Admin Panel</h3>
              <p>You have full access to manage users, stores, and view ratings.</p>
              <Link to="/admin" className="action-link">Go to Admin Dashboard →</Link>
            </div>
          )}

          {user.role === 'user' && (
            <div className="role-info">
              <h3>Browse and Rate Stores</h3>
              <p>Explore stores in your area and share your ratings and reviews.</p>
              <Link to="/stores" className="action-link">Browse Stores →</Link>
            </div>
          )}

          {user.role === 'store_owner' && (
            <div className="role-info">
              <h3>Manage Your Stores</h3>
              <p>View customer ratings and feedback for your stores.</p>
              <Link to="/my-stores" className="action-link">View My Stores →</Link>
            </div>
          )}
        </div>
      ) : (
        <div className="auth-prompt">
          <h2>Get Started</h2>
          <p>Please log in or register to continue</p>
          <div className="auth-buttons">
            <Link to="/login" className="btn login-btn">Login</Link>
            <Link to="/register" className="btn register-btn">Register</Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
