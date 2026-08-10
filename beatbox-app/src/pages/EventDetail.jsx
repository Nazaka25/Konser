import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';
import { eventService } from '../services/api';
import { Calendar, Clock, MapPin, Share2, Info, Camera, Map as MapIcon, ArrowLeft, CheckCircle, Shield, CreditCard, Lock } from 'lucide-react';
import './EventDetail.css';

export default function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { updateBooking } = useBooking();
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [ticketQty, setTicketQty] = useState(1);
  const [event, setEvent] = useState(null);
  const [tickets, setTickets] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    
    const fetchEventData = async () => {
      try {
        setIsLoading(true);
        // Fetch event details (which includes artist, venue, galleries)
        const eventRes = await eventService.getBySlug(id);
        const eventData = eventRes.data.data || eventRes.data;
        
        // The API blueprint includes ticketCategories in the event object or via a separate endpoint
        // Let's fallback to the separate endpoint if needed
        const ticketsRes = await eventService.getTicketCategories(id);
        const ticketsData = ticketsRes.data.data || ticketsRes.data;

        setEvent({
          title: eventData.title || "THE VOID ECHOES",
          subtitle: eventData.description || "A night where independent music comes together.",
          date: eventData.event_date || "Oct 24, 2026",
          time: eventData.start_time || "19:00 WIB",
          venue: eventData.venue?.name || "GBK Stadium",
          city: eventData.venue?.city || "Jakarta",
          gate: "Gate 4",
          image: eventData.banner || "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=2000&auto=format&fit=crop"
        });

        // Map database ticket categories to frontend format
        const mappedTickets = ticketsData.map(t => ({
          id: t.id,
          name: t.name,
          priceStr: `Rp${Number(t.price).toLocaleString('id-ID')}`,
          price: Number(t.price),
          badge: t.remaining_stock < 50 ? 'Selling Fast' : null,
          benefits: t.description ? t.description.split(',') : ['General Admission']
        }));
        
        setTickets(mappedTickets.length > 0 ? mappedTickets : []);
        setError(null);
      } catch (err) {
        console.error('Failed to fetch event details:', err);
        setError('Failed to connect to the BEATBOX backend. Please ensure the Laravel API is running.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchEventData();
  }, [id]);

  const schedule = [
    { time: '18:30', title: 'Doors Open', type: 'normal' },
    { time: '19:30', title: 'Midnight Monologue', type: 'Opening Act' },
    { time: '20:30', title: 'The Static Clouds', type: 'Special Guest' },
    { time: '21:45', title: 'THE ECHO COLLECTIVE', type: 'HEADLINER' },
    { time: '23:30', title: 'Closing Session', type: 'normal' }
  ];

  const serviceFee = 25000;
  const grandTotal = selectedTicket ? (selectedTicket.price * ticketQty) + serviceFee : 0;

  const handleTicketSelect = (ticket) => {
    setSelectedTicket(ticket);
    setTicketQty(1);
  };

  const handleSecureTicket = () => {
    if (!selectedTicket) return;
    
    updateBooking({
      event: {
        title: event.title,
        venue: event.venue,
        city: event.city,
        date: event.date,
        time: event.time,
        image: event.image
      },
      selectedTicket: selectedTicket,
      ticketQty: ticketQty,
      bookingId: null, // Reset for new checkout
      paymentStatus: null
    });
    
    navigate('/checkout');
  };

  return (
    <div className="event-detail-page page-fade-in">
      
      {isLoading ? (
        <div className="container" style={{ paddingTop: '150px', minHeight: '80vh', textAlign: 'center' }}>
          <h3>Loading Event Details...</h3>
        </div>
      ) : error ? (
        <div className="container" style={{ paddingTop: '150px', minHeight: '80vh', textAlign: 'center' }}>
          <h3 style={{ color: 'var(--status-danger)' }}>Connection Error</h3>
          <p>{error}</p>
          <Link to="/events" className="btn btn-primary mt-4">Back to Events</Link>
        </div>
      ) : event && (
        <>
          {/* HERO SECTION */}
      <section className="detail-hero">
        <div 
          className="detail-hero-bg" 
          style={{ backgroundImage: `url(${event.image})` }}
        ></div>
        <div className="detail-hero-overlay"></div>
        
        <div className="container detail-hero-content">
          <Link to="/events" className="back-link">
            <ArrowLeft size={20} /> Back to Events
          </Link>
          
          <div className="hero-status-badges">
            <span className="badge badge-limited">SOLD OUT SOON</span>
            <span className="badge badge-new-show">INDIE SHOW</span>
          </div>
          
          <h1 className="detail-title">{event.title}</h1>
          <p className="detail-subtitle">{event.subtitle}</p>
          
          <div className="detail-meta-grid">
            <div className="meta-item">
              <Calendar className="meta-icon" />
              <div>
                <span className="meta-label">Date</span>
                <span className="meta-value">{event.date}</span>
              </div>
            </div>
            <div className="meta-item">
              <MapPin className="meta-icon" />
              <div>
                <span className="meta-label">Venue</span>
                <span className="meta-value">{event.venue}, {event.city}</span>
              </div>
            </div>
            <div className="meta-item">
              <Clock className="meta-icon" />
              <div>
                <span className="meta-label">Time</span>
                <span className="meta-value">{event.time}</span>
              </div>
            </div>
          </div>
          
          <div className="hero-actions">
            <button 
              className="btn btn-primary btn-lg btn-glow" 
              onClick={() => {
                document.getElementById('ticket-section').scrollIntoView({ behavior: 'smooth' });
              }}
            >
              SECURE MY TICKET
            </button>
            <button className="btn btn-secondary btn-lg">
              <Share2 size={20} /> Share Event
            </button>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="container detail-main-layout">
        
        {/* LEFT COLUMN: Event Info */}
        <div className="detail-left">
          
          <section className="detail-section">
            <h2 className="section-title">About the Night</h2>
            <p className="section-text">
              Describe the atmosphere of the event, celebrating Indonesia's independent music scene with immersive stage production, powerful performances, and an energetic audience. Highlight the experience of live music, creative visuals, and a welcoming festival environment.
            </p>
          </section>

          <section className="detail-section">
            <h2 className="section-title">Stage Schedule</h2>
            <div className="timeline">
              {schedule.map((item, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-time">{item.time}</div>
                  <div className={`timeline-marker ${item.type === 'HEADLINER' ? 'marker-glow' : ''}`}></div>
                  <div className={`timeline-content glass ${item.type === 'HEADLINER' ? 'headliner-card' : ''}`}>
                    <h4 className="timeline-title">{item.title}</h4>
                    {item.type !== 'normal' && (
                      <span className={`timeline-badge ${item.type === 'HEADLINER' ? 'badge-orange' : ''}`}>{item.type}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="detail-section">
            <h2 className="section-title">Essential Info</h2>
            <div className="info-cards-grid">
              <div className="info-card glass">
                <div className="info-icon-wrapper"><Info size={24} /></div>
                <h4>Entry Policy</h4>
                <ul>
                  <li>Minimum age 16+</li>
                  <li>Digital QR ticket required</li>
                  <li>Government-issued ID may be requested</li>
                  <li>Re-entry is not permitted unless specified by the organizer</li>
                </ul>
              </div>
              <div className="info-card glass">
                <div className="info-icon-wrapper"><Camera size={24} /></div>
                <h4>Camera Policy</h4>
                <ul>
                  <li>Smartphones are allowed</li>
                  <li>Professional cameras require organizer approval</li>
                  <li>No drones or professional video equipment without permission</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="detail-section">
            <h2 className="section-title">Relive The Energy</h2>
            <div className="gallery-grid">
              <div className="gallery-img-wrapper">
                <img src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=400&auto=format&fit=crop" alt="Gallery 1" className="gallery-img" />
              </div>
              <div className="gallery-img-wrapper">
                <img src="https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=400&auto=format&fit=crop" alt="Gallery 2" className="gallery-img" />
              </div>
              <div className="gallery-img-wrapper portrait">
                <img src="https://images.unsplash.com/photo-1493225457224-eda0e6fd1463?q=80&w=400&auto=format&fit=crop" alt="Gallery 3" className="gallery-img portrait" />
              </div>
            </div>
            <button className="btn btn-outline btn-block mt-4">View All 42 Photos</button>
          </section>

          <section className="detail-section">
            <h2 className="section-title">Getting There</h2>
            <div className="info-cards-grid mb-4">
              <div className="info-card glass">
                <h4>Public Transportation</h4>
                <ul>
                  <li>MRT Jakarta</li>
                  <li>Get off at Istora Mandiri Station</li>
                  <li>5-minute walk to GBK Gate 4</li>
                  <li>Ride-hailing drop-off available</li>
                </ul>
              </div>
              <div className="info-card glass">
                <h4>Parking Information</h4>
                <ul>
                  <li>Official parking zones</li>
                  <li>Motorcycle parking</li>
                  <li>Car parking</li>
                  <li>Accessible parking area</li>
                </ul>
              </div>
            </div>
            <div className="map-placeholder glass">
              <MapIcon size={48} className="map-icon" />
              <div>
                <h4>{event.venue}</h4>
                <p>{event.gate}</p>
                <p>{event.city}</p>
              </div>
              <button className="btn btn-secondary btn-sm ml-auto">Open in Google Maps</button>
            </div>
          </section>

        </div>

        {/* RIGHT COLUMN: Sticky Ticket Box */}
        <div className="detail-right" id="ticket-section">
          <div className="sticky-ticket-box">
            
            <h3 className="ticket-box-title">Get Your Tickets</h3>
            
            <div className="flash-sale-banner">
              <span className="flash-sale-label">Ticket Flash Sale Ends In</span>
              <div className="countdown-timer">
                <div className="time-block">
                  <span className="time-num">03</span>
                  <span className="time-unit">Days</span>
                </div>
                <span className="time-colon">:</span>
                <div className="time-block">
                  <span className="time-num">14</span>
                  <span className="time-unit">Hours</span>
                </div>
                <span className="time-colon">:</span>
                <div className="time-block">
                  <span className="time-num">26</span>
                  <span className="time-unit">Mins</span>
                </div>
              </div>
            </div>

            <div className="ticket-options">
              {tickets.map(ticket => (
                <div 
                  key={ticket.id} 
                  className={`ticket-option glass ${selectedTicket?.id === ticket.id ? 'selected' : ''}`}
                  onClick={() => handleTicketSelect(ticket)}
                >
                  <div className="ticket-header">
                    <h4>{ticket.name}</h4>
                    <span className="ticket-price">{ticket.priceStr}</span>
                  </div>
                  
                  {ticket.badge && (
                    <div className="ticket-status mt-2">
                      <span className="badge badge-selling-fast">{ticket.badge}</span>
                    </div>
                  )}
                  
                  {ticket.benefits && ticket.benefits.length > 0 && (
                    <ul className="ticket-benefits">
                      {ticket.benefits.map((ben, i) => (
                        <li key={i}>
                          <CheckCircle size={14} className="benefit-icon" /> {ben}
                        </li>
                      ))}
                    </ul>
                  )}
                  
                  <button 
                    className={`btn btn-block ${selectedTicket?.id === ticket.id ? 'btn-primary' : 'btn-secondary'} mt-4`}
                  >
                    {selectedTicket?.id === ticket.id ? 'Selected' : 'Select Ticket'}
                  </button>
                </div>
              ))}
            </div>

            {selectedTicket && (
              <div className="order-summary glass mt-4">
                <h4>Order Summary</h4>
                <div className="summary-row">
                  <span>{selectedTicket.name}</span>
                  <div className="qty-selector">
                    <button 
                      onClick={() => setTicketQty(Math.max(1, ticketQty - 1))}
                      className="qty-btn"
                    >-</button>
                    <span>{ticketQty}</span>
                    <button 
                      onClick={() => setTicketQty(ticketQty + 1)}
                      className="qty-btn"
                    >+</button>
                  </div>
                </div>
                <div className="summary-row text-muted">
                  <span>Service Fee</span>
                  <span>Rp25.000</span>
                </div>
                <div className="summary-divider"></div>
                <div className="summary-row total-row">
                  <span>Grand Total</span>
                  <span className="total-price">Rp{grandTotal.toLocaleString('id-ID')}</span>
                </div>
                
                <button 
                  className="btn btn-primary btn-block btn-lg btn-glow mt-4"
                  onClick={handleSecureTicket}
                >
                  SECURE MY TICKET
                </button>
              </div>
            )}

            <div className="security-notice mt-4">
              <div className="security-item">
                <Lock size={16} /> Secure encrypted checkout
              </div>
              <div className="security-item">
                <Shield size={16} /> Official ticket partner
              </div>
              <div className="security-item">
                <CreditCard size={16} /> Instant digital QR ticket after payment
              </div>
            </div>

            <div className="venue-preview-card glass mt-4">
              <MapPin size={24} className="venue-icon" />
              <div className="venue-info">
                <h4>{event.venue}</h4>
                <p>{event.gate}</p>
                <p>{event.city}</p>
              </div>
              <button className="btn btn-secondary btn-sm ml-auto">Directions</button>
            </div>

          </div>
        </div>
      </div>
      </>
      )}
    </div>
  );
}
