import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle, Download, Ticket, Home, Calendar, MapPin, Clock } from 'lucide-react';
import Stepper from '../components/Stepper';
import { useBooking } from '../context/BookingContext';
import './PaymentSuccess.css';

export default function PaymentSuccess() {
  const { booking, grandTotal } = useBooking();
  const navigate = useNavigate();

  useEffect(() => {
    if (!booking.bookingId) {
      navigate('/events/the-void-echoes');
    }
    window.scrollTo(0, 0);
  }, []);

  const event = booking.event || { title: 'THE VOID ECHOES', venue: 'GBK Stadium', city: 'Jakarta', date: '24 October 2026', time: '19:00 WIB', image: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=600&auto=format&fit=crop' };
  const ticket = booking.selectedTicket || { name: 'Festival Standing' };
  const buyer = booking.buyer;
  const bookingId = booking.bookingId || 'BBX-20261024-001';
  const isVip = ['VIP Lounge', 'Backstage Pass'].includes(ticket.name);

  return (
    <div className="success-page page-fade-in">
      <div className="container success-container">
        <Stepper currentStep={3} />

        {/* Success Header */}
        <div className="success-header">
          <div className="success-check-wrapper">
            <CheckCircle size={80} className="success-check-icon" />
          </div>
          <h1 className="success-title">PAYMENT SUCCESSFUL!</h1>
          <p className="success-subtitle">Your payment has been confirmed. Your digital ticket is ready.</p>
        </div>

        {/* Digital Ticket */}
        <div className="digital-ticket">
          <div className="ticket-left">
            <div className="ticket-event-image-wrapper">
              <img
                src={event.image || 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=600&auto=format&fit=crop'}
                alt="Event"
                className="ticket-event-image"
              />
              <div className="ticket-image-overlay"></div>
              <div className="ticket-image-text">
                <h2 className="ticket-event-title">{event.title}</h2>
              </div>
            </div>
            
            <div className="ticket-details">
              <div className="ticket-detail-row">
                <MapPin size={16} className="ticket-detail-icon" />
                <div>
                  <span className="ticket-detail-label">Venue</span>
                  <span className="ticket-detail-value">{event.venue}, {event.city}</span>
                </div>
              </div>
              <div className="ticket-detail-row">
                <Calendar size={16} className="ticket-detail-icon" />
                <div>
                  <span className="ticket-detail-label">Date</span>
                  <span className="ticket-detail-value">{event.date}</span>
                </div>
              </div>
              <div className="ticket-detail-row">
                <Clock size={16} className="ticket-detail-icon" />
                <div>
                  <span className="ticket-detail-label">Time</span>
                  <span className="ticket-detail-value">{event.time || '19:00 WIB'}</span>
                </div>
              </div>
              <div className="ticket-detail-row">
                <Ticket size={16} className="ticket-detail-icon" />
                <div>
                  <span className="ticket-detail-label">Ticket Type</span>
                  <span className="ticket-detail-value">{ticket.name}</span>
                </div>
              </div>
              
              <div className="ticket-info-row">
                <div>
                  <span className="ticket-detail-label">Booking ID</span>
                  <span className="ticket-booking-id">{bookingId}</span>
                </div>
                <div>
                  <span className="ticket-detail-label">Name</span>
                  <span className="ticket-detail-value">{buyer.fullName || 'Guest'}</span>
                </div>
              </div>
              
              <div className="ticket-badges">
                <span className="ticket-status-badge">✓ VALID</span>
                {isVip && <span className="ticket-vip-badge">{ticket.name === 'Backstage Pass' ? 'BACKSTAGE' : 'VIP PASS'}</span>}
              </div>
            </div>
          </div>

          {/* Tear line */}
          <div className="ticket-tear">
            <div className="tear-notch tear-notch-top"></div>
            <div className="tear-line"></div>
            <div className="tear-notch tear-notch-bottom"></div>
          </div>

          <div className="ticket-right">
            <div className="qr-section">
              <div className="qr-placeholder-small">
                <svg viewBox="0 0 200 200" width="160" height="160">
                  <rect width="200" height="200" fill="#fff" rx="8"/>
                  <rect x="10" y="10" width="60" height="60" fill="none" stroke="#000" strokeWidth="8" rx="4"/>
                  <rect x="24" y="24" width="32" height="32" fill="#000" rx="2"/>
                  <rect x="130" y="10" width="60" height="60" fill="none" stroke="#000" strokeWidth="8" rx="4"/>
                  <rect x="144" y="24" width="32" height="32" fill="#000" rx="2"/>
                  <rect x="10" y="130" width="60" height="60" fill="none" stroke="#000" strokeWidth="8" rx="4"/>
                  <rect x="24" y="144" width="32" height="32" fill="#000" rx="2"/>
                  <rect x="90" y="10" width="10" height="10" fill="#000"/>
                  <rect x="110" y="10" width="10" height="10" fill="#000"/>
                  <rect x="90" y="30" width="10" height="10" fill="#000"/>
                  <rect x="90" y="50" width="10" height="10" fill="#000"/>
                  <rect x="110" y="50" width="10" height="10" fill="#000"/>
                  <rect x="90" y="90" width="10" height="10" fill="#000"/>
                  <rect x="170" y="90" width="10" height="10" fill="#000"/>
                  <rect x="90" y="110" width="10" height="10" fill="#000"/>
                  <rect x="150" y="150" width="10" height="10" fill="#000"/>
                  <rect x="170" y="170" width="10" height="10" fill="#000"/>
                </svg>
              </div>
              <p className="qr-label">Scan for Venue Entry</p>
              
              <div className="ticket-summary-small">
                <p><strong>BEATBOX</strong></p>
                <p>{event.title}</p>
                <p>{event.date} · {event.time || '19:00 WIB'}</p>
                <p>{ticket.name} × {booking.ticketQty || 1}</p>
                <p className="summary-total">Rp{grandTotal.toLocaleString('id-ID')}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="success-actions">
          <button className="btn btn-secondary action-btn">
            <Download size={20} /> Download Ticket (PDF)
          </button>
          <Link to="/my-tickets" className="btn btn-primary action-btn btn-glow">
            <Ticket size={20} /> My Tickets
          </Link>
          <Link to="/" className="btn btn-outline action-btn">
            <Home size={20} /> Back to Home
          </Link>
        </div>

        {/* What's Next */}
        <div className="whats-next-card glass">
          <h3 className="whats-next-title">What's Next? 🎶</h3>
          <ul className="whats-next-list">
            <li><span className="whats-next-bullet">•</span>Show your QR Code at the entrance.</li>
            <li><span className="whats-next-bullet">•</span>Arrive at least 60 minutes before the event.</li>
            <li><span className="whats-next-bullet">•</span>Bring a valid government-issued ID.</li>
            <li><span className="whats-next-bullet">•</span>Follow all organizer guidelines and venue rules.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
