import React, { useEffect, useState } from 'react';
import './CookieConsent.css';

const COOKIE_CONSENT_KEY = 'storeRatingCookieConsent';

const CookieConsent = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const savedChoice = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!savedChoice) {
      setVisible(true);
    }
  }, []);

  const handleChoice = (choice) => {
    localStorage.setItem(COOKIE_CONSENT_KEY, choice);
    setVisible(false);
  };

  if (!visible) {
    return null;
  }

  return (
    <div className="cookie-consent" role="dialog" aria-live="polite" aria-label="Cookie consent banner">
      <div className="cookie-consent__content">
        <p>
          We use cookies to improve your experience, personalize content, and analyze traffic.
        </p>
        <div className="cookie-consent__actions">
          <button
            type="button"
            className="cookie-btn cookie-btn--decline"
            onClick={() => handleChoice('declined')}
          >
            Decline
          </button>
          <button
            type="button"
            className="cookie-btn cookie-btn--accept"
            onClick={() => handleChoice('accepted')}
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
