import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { X, Download, Wallet } from 'lucide-react';
import './TicketModal.css';

export default function TicketModal() {
  const navigate = useNavigate();
  const { id } = useParams();

  // Prevent background scrolling when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleClose = () => {
    // Navigate back to the profile page
    navigate('/profile');
  };

  const handleOverlayClick = (e) => {
    if (e.target.classList.contains('ticket-modal-overlay')) {
      handleClose();
    }
  };

  return (
    <div className="ticket-modal-overlay" onClick={handleOverlayClick}>
      <div className="ticket-modal-container">
        <button className="ticket-modal-close" onClick={handleClose} aria-label="Close ticket">
          <X size={20} />
        </button>

        <div className="ticket-modal-content">
          {/* Left Side */}
          <div className="ticket-modal-left">
            <div className="ticket-modal-header">
              <span className="entry-pass-label">OFFICIAL ENTRY PASS</span>
              <h2 className="ticket-modal-title">THE PANTURAS</h2>
              <p className="ticket-modal-subtitle">GALESO TOUR 2024</p>
            </div>

            <div className="ticket-modal-info">
              <div className="info-block">
                <span className="info-label">Event Venue</span>
                <span className="info-value">Basket Hall Senayan<br/>Jakarta</span>
              </div>
              <div className="info-block">
                <span className="info-label">Date & Time</span>
                <span className="info-value">12 MAR 2024<br/>Doors Open 18:00 WIB</span>
              </div>
            </div>

            <div className="ticket-personal-info">
              <div className="info-block">
                <span className="info-label">Section</span>
                <span className="info-value">Festival A</span>
              </div>
              <div className="info-block">
                <span className="info-label">Row</span>
                <span className="info-value">E</span>
              </div>
              <div className="info-block">
                <span className="info-label">Seat</span>
                <span className="info-value">21</span>
              </div>
              <div className="info-block wide">
                <span className="info-label">Booking ID</span>
                <span className="info-value" style={{fontFamily: 'monospace', color: 'var(--accent-orange)'}}>
                  {id || 'BBX-9921-X'}
                </span>
              </div>
              <div className="info-block wide">
                <span className="info-label">Purchased By</span>
                <span className="info-value">Budi Santoso</span>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="ticket-modal-right">
            <div className="qr-box">
              <svg viewBox="0 0 200 200" width="160" height="160">
                <rect width="200" height="200" fill="#fff" rx="8"/>
                <rect x="10" y="10" width="60" height="60" fill="none" stroke="#000" strokeWidth="8" rx="4"/>
                <rect x="24" y="24" width="32" height="32" fill="#000" rx="2"/>
                <rect x="130" y="10" width="60" height="60" fill="none" stroke="#000" strokeWidth="8" rx="4"/>
                <rect x="144" y="24" width="32" height="32" fill="#000" rx="2"/>
                <rect x="10" y="130" width="60" height="60" fill="none" stroke="#000" strokeWidth="8" rx="4"/>
                <rect x="24" y="144" width="32" height="32" fill="#000" rx="2"/>
                <rect x="90" y="10" width="10" height="10" fill="#000"/>
                <rect x="110" y="50" width="10" height="10" fill="#000"/>
                <rect x="90" y="90" width="10" height="10" fill="#000"/>
                <rect x="170" y="90" width="10" height="10" fill="#000"/>
                <rect x="90" y="110" width="10" height="10" fill="#000"/>
                <rect x="130" y="110" width="10" height="10" fill="#000"/>
                <rect x="150" y="150" width="10" height="10" fill="#000"/>
              </svg>
            </div>
            <p className="qr-caption">SHOW AT THE ENTRANCE</p>
            
            <div className="barcode-placeholder"></div>
            <p className="barcode-text">{id || 'BBX9921X'}48902</p>
          </div>
        </div>

        {/* Footer */}
        <div className="ticket-modal-footer">
          <p className="modal-instruction">
            Arrive early. Bring a valid ID matching the purchaser name. Present this QR code at the entrance gate.
          </p>
          <div className="modal-actions">
            <button className="btn btn-primary btn-sm btn-glow">
              <Download size={16} /> DOWNLOAD PDF
            </button>
            <button className="btn btn-wallet btn-sm">
              <Wallet size={16} /> ADD TO WALLET
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
