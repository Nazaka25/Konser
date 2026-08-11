import { Link, useLocation } from 'react-router-dom';
import { Disc, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import './Navbar.css';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // Check auth status
    const token = localStorage.getItem('beatbox_token');
    setIsAuthenticated(!!token);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Events', path: '/events' },
    { name: 'Artists', path: '/artists' },
    { name: 'My Tickets', path: '/my-tickets' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  // Helper to determine active state including nested routes
  const isActive = (path) => {
    if (path === '/' && location.pathname !== '/') return false;
    return location.pathname.startsWith(path);
  };

  return (
    <nav className={`navbar ${isScrolled ? 'glass-nav' : ''}`}>
      <div className="container nav-container">
        
        {/* Left: Brand */}
        <div className="nav-brand-section">
          <Link to="/" className="brand">
            <Disc className="brand-icon" />
            <span className="brand-text">BEATBOX</span>
          </Link>
        </div>

        {/* Center: Navigation */}
        <div className="nav-links">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`nav-link ${isActive(link.path) ? 'active' : ''}`}
            >
              {link.name}
              <div className="nav-underline"></div>
            </Link>
          ))}
        </div>

        {/* Right: Auth */}
        <div className="nav-auth">
          {isAuthenticated ? (
            <Link to="/profile" className="btn btn-primary nav-profile">
              My Profile
            </Link>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary nav-login">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary nav-register">
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="mobile-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="mobile-menu glass-nav">
          <div className="mobile-nav-links">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`mobile-nav-link ${isActive(link.path) ? 'active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="mobile-nav-auth">
            {isAuthenticated ? (
              <Link to="/profile" className="btn btn-primary btn-block" onClick={() => setMobileMenuOpen(false)}>
                My Profile
              </Link>
            ) : (
              <>
                <Link to="/login" className="btn btn-secondary btn-block" onClick={() => setMobileMenuOpen(false)}>
                  Login
                </Link>
                <Link to="/register" className="btn btn-primary btn-block" onClick={() => setMobileMenuOpen(false)}>
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
