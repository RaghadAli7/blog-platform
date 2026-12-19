import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const STORAGE_KEY = 'cookie_consent';

type ConsentState = 'accepted' | 'declined' | null;

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY) as ConsentState;
    if (!stored) setVisible(true);
  }, []);

  const save = (value: Exclude<ConsentState, null>) => {
    localStorage.setItem(STORAGE_KEY, value);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="cookie-consent" role="dialog" aria-live="polite">
      <div className="cookie-consent__body">
        <p>
          We use cookies to improve your experience. You can accept or decline
          non-essential cookies. See our{' '}
          <Link to="/privacy">Privacy Policy</Link>.
        </p>
      </div>
      <div className="cookie-consent__actions">
        <button className="btn btn--ghost" onClick={() => save('declined')}>
          Decline
        </button>
        <button className="btn btn--primary" onClick={() => save('accepted')}>
          Accept
        </button>
      </div>
    </div>
  );
}