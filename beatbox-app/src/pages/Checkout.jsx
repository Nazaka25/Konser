import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, CheckCircle, Lock, Headphones, Calendar, MapPin, ChevronDown } from 'lucide-react';
import Stepper from '../components/Stepper';
import { useBooking } from '../context/BookingContext';
import './Checkout.css';

const COUNTRY_CODES = ['+62', '+1', '+44', '+61', '+65', '+60', '+81', '+82'];

export default function Checkout() {
  const { booking, updateBooking, serviceFee, tax, subtotal, grandTotal } = useBooking();
  const navigate = useNavigate();

  const [form, setForm] = useState({ ...booking.buyer });
  const [errors, setErrors] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(9 * 60 + 57);
  const [touched, setTouched] = useState({});

  // Redirect if no ticket selected
  useEffect(() => {
    if (!booking.selectedTicket) {
      navigate('/events/the-void-echoes');
    }
  }, []);

  // Countdown timer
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

  const validate = (field, value) => {
    const v = value || '';
    switch (field) {
      case 'fullName': return v.trim().length < 2 ? 'Full name is required' : '';
      case 'identityNumber': return v.trim().length < 8 ? 'Valid ID number is required' : '';
      case 'email': return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Valid email is required' : '';
      case 'phone': return v.trim().length < 8 ? 'Valid phone number is required' : '';
      default: return '';
    }
  };

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (touched[field]) {
      setErrors(prev => ({ ...prev, [field]: validate(field, value) }));
    }
  };

  const handleBlur = (field) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    setErrors(prev => ({ ...prev, [field]: validate(field, form[field]) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const allFields = ['fullName', 'identityNumber', 'email', 'phone'];
    const newErrors = {};
    allFields.forEach(f => { newErrors[f] = validate(f, form[f]); });
    setErrors(newErrors);
    setTouched(Object.fromEntries(allFields.map(f => [f, true])));

    if (Object.values(newErrors).every(e => !e)) {
      updateBooking({ buyer: form });
      navigate('/payment');
    }
  };

  const event = booking.event || {
    title: 'THE VOID ECHOES',
    venue: 'GBK Stadium',
    city: 'Jakarta',
    date: '24 October 2026',
  };
  const ticket = booking.selectedTicket || { name: 'Festival Standing', priceStr: 'Rp450.000' };
  const qty = booking.ticketQty || 1;

  return (
    <div className="checkout-page page-fade-in">
      <div className="container checkout-container">
        <Stepper currentStep={1} />

        <div className="checkout-layout">
          {/* LEFT: Ticket Holder Form */}
          <div className="checkout-left">
            <div className="checkout-card glass">
              <h2 className="checkout-section-title">Ticket Holder Details</h2>
              <p className="checkout-section-sub">Enter the information for the primary ticket holder.</p>

              <form className="checkout-form" onSubmit={handleSubmit} noValidate>
                
                <div className="form-row">
                  <div className={`form-field ${errors.fullName && touched.fullName ? 'has-error' : ''} ${form.fullName ? 'has-value' : ''}`}>
                    <input
                      id="fullName"
                      type="text"
                      className="checkout-input"
                      value={form.fullName}
                      onChange={e => handleChange('fullName', e.target.value)}
                      onBlur={() => handleBlur('fullName')}
                      placeholder=" "
                      autoComplete="name"
                    />
                    <label htmlFor="fullName" className="floating-label">Full Name *</label>
                    {errors.fullName && touched.fullName && <span className="field-error">{errors.fullName}</span>}
                  </div>
                </div>

                <div className="form-row">
                  <div className={`form-field ${errors.identityNumber && touched.identityNumber ? 'has-error' : ''} ${form.identityNumber ? 'has-value' : ''}`}>
                    <input
                      id="identityNumber"
                      type="text"
                      className="checkout-input"
                      value={form.identityNumber}
                      onChange={e => handleChange('identityNumber', e.target.value)}
                      onBlur={() => handleBlur('identityNumber')}
                      placeholder=" "
                      autoComplete="off"
                    />
                    <label htmlFor="identityNumber" className="floating-label">Identity Number (NIK / Passport) *</label>
                    {errors.identityNumber && touched.identityNumber && <span className="field-error">{errors.identityNumber}</span>}
                  </div>
                </div>

                <div className="form-row">
                  <div className={`form-field ${errors.email && touched.email ? 'has-error' : ''} ${form.email ? 'has-value' : ''}`}>
                    <input
                      id="email"
                      type="email"
                      className="checkout-input"
                      value={form.email}
                      onChange={e => handleChange('email', e.target.value)}
                      onBlur={() => handleBlur('email')}
                      placeholder=" "
                      autoComplete="email"
                    />
                    <label htmlFor="email" className="floating-label">Email Address *</label>
                    {errors.email && touched.email && <span className="field-error">{errors.email}</span>}
                  </div>
                </div>

                <div className="form-row phone-row">
                  <div className="form-field phone-code-field">
                    <div className="select-wrapper">
                      <select
                        className="checkout-input checkout-select"
                        value={form.countryCode}
                        onChange={e => handleChange('countryCode', e.target.value)}
                      >
                        {COUNTRY_CODES.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                      <ChevronDown size={16} className="select-chevron" />
                    </div>
                  </div>
                  <div className={`form-field phone-num-field ${errors.phone && touched.phone ? 'has-error' : ''} ${form.phone ? 'has-value' : ''}`}>
                    <input
                      id="phone"
                      type="tel"
                      className="checkout-input"
                      value={form.phone}
                      onChange={e => handleChange('phone', e.target.value)}
                      onBlur={() => handleBlur('phone')}
                      placeholder=" "
                      autoComplete="tel"
                    />
                    <label htmlFor="phone" className="floating-label">Phone Number *</label>
                    {errors.phone && touched.phone && <span className="field-error">{errors.phone}</span>}
                  </div>
                </div>

                <button type="submit" className="btn btn-primary btn-block btn-glow checkout-submit">
                  Continue to Payment →
                </button>
              </form>
            </div>

            {/* Security Badges */}
            <div className="security-badges glass">
              <div className="security-badge-item">
                <Shield size={20} className="sec-icon" />
                <span>Official Ticket Partner</span>
              </div>
              <div className="security-badge-item">
                <Lock size={20} className="sec-icon" />
                <span>Encrypted Transaction</span>
              </div>
              <div className="security-badge-item">
                <CheckCircle size={20} className="sec-icon" />
                <span>Instant Digital Ticket</span>
              </div>
              <div className="security-badge-item">
                <Headphones size={20} className="sec-icon" />
                <span>Customer Support Available</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Order Summary */}
          <div className="checkout-right">
            <div className="order-summary-card glass sticky-card">
              <h3 className="order-title">Order Summary</h3>
              
              <div className="order-event-info">
                <div className="order-event-image-wrapper">
                  <img
                    src="https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=600&auto=format&fit=crop"
                    alt="Event"
                    className="order-event-image"
                  />
                </div>
                <div>
                  <h4 className="order-event-name">{event.title}</h4>
                  <div className="order-meta">
                    <div className="order-meta-row">
                      <MapPin size={14} />
                      <span>{event.venue}, {event.city}</span>
                    </div>
                    <div className="order-meta-row">
                      <Calendar size={14} />
                      <span>{event.date}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="order-divider"></div>

              <div className="order-ticket-info">
                <div className="order-row">
                  <span className="order-label">Ticket Type</span>
                  <span className="order-value">{ticket.name}</span>
                </div>
                <div className="order-row">
                  <span className="order-label">Quantity</span>
                  <span className="order-value">{qty}x</span>
                </div>
              </div>

              <div className="order-divider"></div>

              <div className="order-pricing">
                <div className="order-row">
                  <span className="order-label">Subtotal</span>
                  <span className="order-value">Rp{subtotal.toLocaleString('id-ID')}</span>
                </div>
                <div className="order-row">
                  <span className="order-label">Service Fee</span>
                  <span className="order-value">Rp{serviceFee.toLocaleString('id-ID')}</span>
                </div>
                <div className="order-row">
                  <span className="order-label">Tax (11%)</span>
                  <span className="order-value">Rp{tax.toLocaleString('id-ID')}</span>
                </div>
              </div>

              <div className="order-divider"></div>

              <div className="order-row total-row">
                <span>Grand Total</span>
                <span className="grand-total-price">Rp{grandTotal.toLocaleString('id-ID')}</span>
              </div>

              <div className="ticket-countdown">
                <span className="countdown-text">⏱ Ticket held for</span>
                <span className={`countdown-time ${secondsLeft < 60 ? 'urgent' : ''}`}>{mins}:{secs}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
