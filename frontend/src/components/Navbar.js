import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <img src="/logo-store-rating.svg" alt="StoreRating logo" className="navbar-logo-icon" />
          <span>StoreRating</span>
        </Link>
        <div className="navbar-menu">
          {user ? (
            <>
              <span className="user-info">Welcome, {user.name} ({user.role})</span>
              {user.role === 'admin' && (
                <Link to="/admin" className="nav-link">
                  Admin Dashboard
                </Link>
              )}
              {user.role === 'user' && (
                <Link to="/stores" className="nav-link">
                  Stores
                </Link>
              )}
              {user.role === 'store_owner' && (
                <Link to="/my-stores" className="nav-link">
                  My Stores
                </Link>
              )}
              <Link to="/change-password" className="nav-link">
                Change Password
              </Link>
              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">
                Login
              </Link>
              <Link to="/register" className="nav-link">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
