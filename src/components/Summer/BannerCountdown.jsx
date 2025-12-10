'use client'; // for app router OR if using state/effect

import { useEffect, useState } from 'react';
import './BannerCountdown.css';

export default function BannerCountdown() {
  const [timeLeft, setTimeLeft] = useState({});
  const [visible, setVisible] = useState(true);

  const targetDate = new Date('2025-08-11T00:00:00');

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const diff = targetDate - now;

      if (diff <= 0) {
        clearInterval(interval);
        setTimeLeft({});
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  if (!visible) return null;

  return (
    <div className="banner">
      <div >
        <h2>Earlybird closes in:</h2>
       <div className="countdown">
       <div className="count-box">
          <span>{String(timeLeft.days || 0).padStart(2, '0')}</span>
          <label>Days</label>
        </div>
        <div className="count-box">
          <span>{String(timeLeft.hours || 0).padStart(2, '0')}</span>
          <label>Hrs</label>
        </div>
        <div className="count-box">
          <span>{String(timeLeft.minutes || 0).padStart(2, '0')}</span>
          <label>Mins</label>
        </div>
        <div className="count-box">
          <span>{String(timeLeft.seconds || 0).padStart(2, '0')}</span>
          <label>Secs</label>
        </div>
       </div>
      </div>

      <div className="banner-text">
        <p>
          <strong>100% Online</strong> (Join from anywhere)  (4 Weeks)
        </p>
        <small>Flexible, self-paced learning & live check-ins</small>
      </div>

     
    </div>
  );
}
