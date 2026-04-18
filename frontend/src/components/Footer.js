import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="app-footer">
      <div className="app-footer-container">
        <div className="footer-brand">
          <h4>StoreRating</h4>
          <p>Rate smarter. Discover better stores.</p>
        </div>

        <div className="footer-links">
          <Link to="/" className="footer-link">Home</Link>
          <Link to="/stores" className="footer-link">Stores</Link>
          <Link to="/my-stores" className="footer-link">My Stores</Link>
          <Link to="/change-password" className="footer-link">Security</Link>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {year} StoreRating. All rights reserved.</span>
      </div>
    </footer>
  );
};

export default Footer;
