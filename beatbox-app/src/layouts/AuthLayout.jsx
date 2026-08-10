import { Outlet, Link } from 'react-router-dom';
import { Disc } from 'lucide-react';
import './AuthLayout.css';

export default function AuthLayout() {
  return (
    <div className="auth-layout">

      {/* Left Side — Branding Panel */}
      <div className="auth-left-panel">
        <div className="auth-left-inner">
          {/* Logo */}
          <Link to="/" className="brand auth-brand">
            <Disc className="brand-icon" />
            <span className="brand-text">BEATBOX</span>
          </Link>

          {/* Decorative Content */}
          <div className="auth-promo">
            <div className="promo-badge">🎶 Indonesia's #1 Indie Ticket Platform</div>
            <h2 className="promo-heading">Your Next<br />Concert Awaits.</h2>
            <p className="promo-subtext">
              Book tickets to the best indie, alternative, surf rock, and pop-rock shows happening across Indonesia. Fast, secure, and seamless.
            </p>
            <div className="promo-stats">
              <div className="stat-item">
                <span className="stat-num">12K+</span>
                <span className="stat-label">Concerts Listed</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-num">250K+</span>
                <span className="stat-label">Tickets Sold</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-num">98%</span>
                <span className="stat-label">Happy Fans</span>
              </div>
            </div>
          </div>

          <p className="auth-panel-footer">© 2026 BEATBOX. All rights reserved.</p>
        </div>

        {/* Ambient glow effects */}
        <div className="glow glow-orange"></div>
        <div className="glow glow-blue"></div>
      </div>

      {/* Right Side — Form */}
      <div className="auth-right-panel">
        <div className="auth-card page-fade-in">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
