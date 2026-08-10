import { Link } from 'react-router-dom';
import { Disc } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          
          {/* Column 1: Brand */}
          <div className="footer-col">
            <Link to="/" className="brand">
              <Disc className="brand-icon" />
              <span className="brand-text">BEATBOX</span>
            </Link>
            <p className="footer-description">
              Indonesia's home for discovering indie concerts.
            </p>
          </div>
          
          {/* Column 2: Explore */}
          <div className="footer-col">
            <h4 className="footer-heading">Explore</h4>
            <div className="footer-links">
              <Link to="/">Home</Link>
              <Link to="/events">Events</Link>
              <Link to="/artists">Artists</Link>
              <Link to="/my-tickets">My Tickets</Link>
            </div>
          </div>

          {/* Column 3: Legal */}
          <div className="footer-col">
            <h4 className="footer-heading">Legal</h4>
            <div className="footer-links">
              <Link to="/privacy">Privacy Policy</Link>
              <Link to="/terms">Terms</Link>
              <Link to="/refund">Refund Policy</Link>
              <Link to="/help">Help Center</Link>
            </div>
          </div>

          {/* Column 4: Newsletter */}
          <div className="footer-col footer-newsletter">
            <h4 className="footer-heading">Stay in the Loop</h4>
            <p className="footer-subtext">Join our newsletter for exclusive updates.</p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Email address" className="newsletter-input" required />
              <button type="submit" className="btn btn-primary newsletter-btn">Join</button>
            </form>
          </div>
        </div>
        
        {/* Bottom Footer */}
        <div className="footer-bottom">
          <p>© 2026 BEATBOX. All rights reserved.</p>
          <div className="social-links">
            <a href="#" aria-label="Instagram">Instagram</a>
            <a href="#" aria-label="X">X</a>
            <a href="#" aria-label="Discord">Discord</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
