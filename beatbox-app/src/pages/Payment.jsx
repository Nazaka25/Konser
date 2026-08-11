import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Lock, ChevronDown, ChevronRight, HelpCircle, MessageCircle } from 'lucide-react';
import Stepper from '../components/Stepper';
import { useBooking } from '../context/BookingContext';
import { orderService, paymentService } from '../services/api';
import './Payment.css';

const PAYMENT_METHODS = {
  'Virtual Account': ['Mandiri', 'BCA', 'BNI', 'BRI'],
  'Credit / Debit Card': ['Visa', 'Mastercard', 'American Express'],
  'E-Wallet': ['GoPay', 'OVO', 'DANA', 'ShopeePay'],
};

export default function Payment() {
  const { booking, updateBooking, grandTotal } = useBooking();
  const navigate = useNavigate();

  const [secondsLeft, setSecondsLeft] = useState(14 * 60 + 56);
  const [selectedMethod, setSelectedMethod] = useState(null);
  const [expandedSection, setExpandedSection] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Redirect if missing info
  useEffect(() => {
    if (!booking.selectedTicket || !booking.buyer.fullName) {
      navigate('/checkout');
    }
    // Generate booking ID if not set
    if (!booking.bookingId) {
      updateBooking({ bookingId: `BBX-20261024-${String(Math.floor(Math.random() * 999) + 1).padStart(3, '0')}` });
    }
  }, []);

  // Countdown
  useEffect(() => {
    const t = setInterval(() => {
      setSecondsLeft(s => {
        if (s <= 0) { clearInterval(t); return 0; }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const handleConfirm = async () => {
    try {
      setIsLoading(true);
      
      const orderRes = await orderService.create({
        items: [{
          ticket_category_id: ticket.id,
          quantity: qty
        }]
      });
      const orderData = orderRes.data;

      await paymentService.initiate({
        order_id: orderData.id
      });

      updateBooking({ paymentStatus: 'success', bookingId: orderData.order_code });
      navigate('/payment/success');
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Failed to process payment. ' + (error.response?.data?.message || ''));
    } finally {
      setIsLoading(false);
    }
  };

  const event = booking.event || { title: 'THE VOID ECHOES', venue: 'GBK Stadium', city: 'Jakarta', date: '24 October 2026' };
  const ticket = booking.selectedTicket || { name: 'Festival Standing' };
  const qty = booking.ticketQty || 1;
  const buyer = booking.buyer;

  return (
    <div className="payment-page page-fade-in">
      <div className="container payment-container">
        <Stepper currentStep={2} />

        <div className="payment-layout">
          {/* LEFT: Booking Summary + QRIS */}
          <div className="payment-left">
            
            {/* Booking Summary */}
            <div className="payment-card glass">
              <h3 className="payment-card-title">Booking Summary</h3>
              <div className="booking-summary-grid">
                <div className="booking-row">
                  <span className="booking-label">Booking ID</span>
                  <span className="booking-value booking-id">{booking.bookingId || 'BBX-20261024-001'}</span>
                </div>
                <div className="booking-row">
                  <span className="booking-label">Customer Name</span>
                  <span className="booking-value">{buyer.fullName || '—'}</span>
                </div>
                <div className="booking-row">
                  <span className="booking-label">Event</span>
                  <span className="booking-value">{event.title}</span>
                </div>
                <div className="booking-row">
                  <span className="booking-label">Venue</span>
                  <span className="booking-value">{event.venue}, {event.city}</span>
                </div>
                <div className="booking-row">
                  <span className="booking-label">Ticket Category</span>
                  <span className="booking-value">{ticket.name}</span>
                </div>
                <div className="booking-row">
                  <span className="booking-label">Quantity</span>
                  <span className="booking-value">{qty}x</span>
                </div>
                <div className="booking-row total-highlight">
                  <span className="booking-label">Grand Total</span>
                  <span className="booking-total-price">Rp{grandTotal.toLocaleString('id-ID')}</span>
                </div>
              </div>
            </div>

            {/* QRIS Payment */}
            <div className="payment-card glass qris-card">
              <div className="qris-header">
                <div className="qris-logo-row">
                  <div className="qris-logo">QRIS</div>
                  <span className="qris-label">Standard Pembayaran Nasional</span>
                </div>
              </div>
              
              <div className="qris-body">
                <div className="qr-placeholder">
                  <div className="qr-inner">
                    {/* SVG QR placeholder pattern */}
                    <svg viewBox="0 0 200 200" width="180" height="180">
                      <rect width="200" height="200" fill="#fff" rx="8"/>
                      {/* QR code pattern (decorative) */}
                      <rect x="10" y="10" width="60" height="60" fill="none" stroke="#000" strokeWidth="8" rx="4"/>
                      <rect x="24" y="24" width="32" height="32" fill="#000" rx="2"/>
                      <rect x="130" y="10" width="60" height="60" fill="none" stroke="#000" strokeWidth="8" rx="4"/>
                      <rect x="144" y="24" width="32" height="32" fill="#000" rx="2"/>
                      <rect x="10" y="130" width="60" height="60" fill="none" stroke="#000" strokeWidth="8" rx="4"/>
                      <rect x="24" y="144" width="32" height="32" fill="#000" rx="2"/>
                      {/* Data cells */}
                      <rect x="90" y="10" width="10" height="10" fill="#000"/>
                      <rect x="110" y="10" width="10" height="10" fill="#000"/>
                      <rect x="90" y="30" width="10" height="10" fill="#000"/>
                      <rect x="90" y="50" width="10" height="10" fill="#000"/>
                      <rect x="110" y="50" width="10" height="10" fill="#000"/>
                      <rect x="90" y="90" width="10" height="10" fill="#000"/>
                      <rect x="110" y="90" width="10" height="10" fill="#000"/>
                      <rect x="130" y="90" width="10" height="10" fill="#000"/>
                      <rect x="150" y="90" width="10" height="10" fill="#000"/>
                      <rect x="170" y="90" width="10" height="10" fill="#000"/>
                      <rect x="90" y="110" width="10" height="10" fill="#000"/>
                      <rect x="130" y="110" width="10" height="10" fill="#000"/>
                      <rect x="90" y="130" width="10" height="10" fill="#000"/>
                      <rect x="110" y="130" width="10" height="10" fill="#000"/>
                      <rect x="130" y="130" width="10" height="10" fill="#000"/>
                      <rect x="150" y="150" width="10" height="10" fill="#000"/>
                      <rect x="170" y="130" width="10" height="10" fill="#000"/>
                      <rect x="170" y="150" width="10" height="10" fill="#000"/>
                      <rect x="170" y="170" width="10" height="10" fill="#000"/>
                      <rect x="150" y="170" width="10" height="10" fill="#000"/>
                      <rect x="130" y="170" width="10" height="10" fill="#000"/>
                      <rect x="110" y="170" width="10" height="10" fill="#000"/>
                    </svg>
                  </div>
                </div>
                
                <div className="qris-amount">
                  <span className="qris-amount-label">Payment Amount</span>
                  <span className="qris-amount-value">Rp{grandTotal.toLocaleString('id-ID')}</span>
                </div>
                
                <div className="qris-countdown">
                  <span>Payment expires in</span>
                  <span className={`qris-timer ${secondsLeft < 60 ? 'urgent' : ''}`}>{mins}:{secs}</span>
                </div>

                <div className="qris-steps">
                  <p className="qris-steps-title">How to Pay:</p>
                  <ol>
                    <li>Open your mobile banking or e-wallet app</li>
                    <li>Select "Scan QR" or "QR Payment"</li>
                    <li>Scan the QR code above</li>
                    <li>Confirm the payment amount</li>
                    <li>Click "I've Completed Payment" below</li>
                  </ol>
                </div>

                <button onClick={handleConfirm} disabled={isLoading} className="btn btn-primary btn-block btn-glow payment-cta">
                  {isLoading ? 'PROCESSING PAYMENT...' : 'I\'VE COMPLETED PAYMENT'}
                </button>
                <button onClick={() => navigate('/events/the-void-echoes')} className="btn btn-outline btn-block mt-2">
                  CANCEL PAYMENT
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT: Other Methods + Security + Support */}
          <div className="payment-right">
            
            {/* Other Payment Methods */}
            <div className="payment-card glass">
              <h3 className="payment-card-title">Other Payment Methods</h3>
              
              {Object.entries(PAYMENT_METHODS).map(([section, methods]) => (
                <div key={section} className="accordion-item">
                  <button
                    className={`accordion-trigger ${expandedSection === section ? 'open' : ''}`}
                    onClick={() => setExpandedSection(expandedSection === section ? null : section)}
                  >
                    <span>{section}</span>
                    <ChevronDown size={18} className={`accordion-arrow ${expandedSection === section ? 'rotated' : ''}`} />
                  </button>
                  {expandedSection === section && (
                    <div className="accordion-content">
                      {methods.map(method => (
                        <button
                          key={method}
                          className={`method-btn ${selectedMethod === method ? 'selected' : ''}`}
                          onClick={() => setSelectedMethod(method)}
                        >
                          <div className="method-icon">{method[0]}</div>
                          <span>{method}</span>
                          <ChevronRight size={16} className="method-arrow" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Security Card */}
            <div className="payment-card glass security-card">
              <h4 className="payment-card-title">Secure & Encrypted</h4>
              <div className="security-list">
                <div className="security-item-row">
                  <Shield size={18} className="sec-icon" /> PCI DSS Compliant
                </div>
                <div className="security-item-row">
                  <Lock size={18} className="sec-icon" /> SSL Protected
                </div>
                <div className="security-item-row">
                  <Shield size={18} className="sec-icon" /> Official Payment Partner
                </div>
              </div>
            </div>

            {/* Support Card */}
            <div className="payment-card glass support-card">
              <h4 className="payment-card-title">Need Help?</h4>
              <p className="support-desc">Our support team is available 24/7 to assist you with your booking.</p>
              <div className="support-links">
                <a href="#" className="support-link"><MessageCircle size={16} /> Contact Support</a>
                <a href="#" className="support-link"><HelpCircle size={16} /> FAQ</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
