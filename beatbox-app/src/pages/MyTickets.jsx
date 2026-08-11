import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Ticket, Calendar, MapPin, Download, ArrowRight } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { ticketService } from '../services/api';
import './MyTickets.css';

export default function MyTickets() {
  const { booking } = useBooking();
  const [pastTickets, setPastTickets] = useState([]);
  const hasActiveTicket = booking.bookingId && booking.paymentStatus === 'success';

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const res = await ticketService.getMyTickets();
        
        const mappedTickets = res.data.map(ticket => {
          const firstItem = ticket.order?.items && ticket.order.items[0] ? ticket.order.items[0] : null;
          const event = firstItem?.category?.event;

          return {
            id: ticket.ticket_code,
            artist: event?.artist?.name || event?.name || 'Artist',
            tourName: event?.name || 'Event',
            date: event?.date || 'Unknown Date',
            venue: event?.venue || 'Unknown Venue',
            ticketType: firstItem?.category?.name || 'General',
            status: ticket.status === 'valid' ? 'Upcoming' : 'Used',
            image: event?.artist?.image || 'https://images.unsplash.com/photo-1540039155732-6761b54cb9f3?q=80&w=400&auto=format&fit=crop',
          };
        });

        setPastTickets(mappedTickets);
      } catch (err) {
        console.error(err);
      }
    };
    fetchTickets();
  }, []);

  return (
    <div className="my-tickets-page page-fade-in">
      <div className="container">
        <div className="my-tickets-header">
          <h1 className="my-tickets-title">My Tickets</h1>
          <p className="my-tickets-subtitle">All your concert tickets, right here.</p>
        </div>

        {/* Active ticket from context */}
        {hasActiveTicket && (
          <div className="tickets-section">
            <h2 className="tickets-section-title">
              <span className="live-badge">ACTIVE</span> Current Order
            </h2>
            <div className="ticket-item active-ticket glass">
              <div className="ticket-item-image-wrapper">
                <img
                  src={booking.event?.image || 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=400&auto=format&fit=crop'}
                  alt="Event"
                  className="ticket-item-image"
                />
              </div>
              <div className="ticket-item-info">
                <div className="ticket-item-header">
                  <h3>{booking.event?.title || 'THE VOID ECHOES'}</h3>
                  <span className="ticket-status-pill upcoming">Upcoming</span>
                </div>
                <div className="ticket-item-meta">
                  <span><Calendar size={14} /> {booking.event?.date || '24 Oct 2026'}</span>
                  <span><MapPin size={14} /> {booking.event?.venue || 'GBK Stadium'}, Jakarta</span>
                  <span><Ticket size={14} /> {booking.selectedTicket?.name} × {booking.ticketQty}</span>
                </div>
                <div className="ticket-item-id">Booking ID: <strong>{booking.bookingId}</strong></div>
              </div>
              <div className="ticket-item-actions">
                <Link to="/payment/success" className="btn btn-secondary btn-sm">View Ticket</Link>
                <button className="btn btn-outline btn-sm"><Download size={14} /> Download</button>
              </div>
            </div>
          </div>
        )}

        {/* Past Tickets */}
        <div className="tickets-section">
          <h2 className="tickets-section-title">Order History</h2>
          <div className="tickets-list">
            {pastTickets.length === 0 ? (
              <div style={{ padding: '2rem', textAlign: 'center' }}>No ticket history found.</div>
            ) : (
              pastTickets.map(t => (
                <div key={t.id} className="ticket-item glass">
                  <div className="ticket-item-image-wrapper">
                    <img src={t.image} alt={t.artist} className="ticket-item-image" />
                  </div>
                  <div className="ticket-item-info">
                    <div className="ticket-item-header">
                      <div>
                        <h3>{t.artist}</h3>
                        <p className="ticket-tour">{t.tourName}</p>
                      </div>
                      <span className={`ticket-status-pill ${t.status === 'Used' ? 'used' : 'upcoming'}`}>
                        {t.status}
                      </span>
                    </div>
                    <div className="ticket-item-meta">
                      <span><Calendar size={14} /> {t.date}</span>
                      <span><MapPin size={14} /> {t.venue}</span>
                      <span><Ticket size={14} /> {t.ticketType}</span>
                    </div>
                    <div className="ticket-item-id">Booking ID: <strong>{t.id}</strong></div>
                  </div>
                  <div className="ticket-item-actions">
                    {t.status === 'Upcoming' && (
                      <button className="btn btn-primary btn-sm">View Ticket</button>
                    )}
                    <button className="btn btn-outline btn-sm"><Download size={14} /> Download</button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Explore More CTA */}
        <div className="explore-cta glass">
          <div>
            <h3>Discover More Shows</h3>
            <p>Find your next concert experience on BEATBOX.</p>
          </div>
          <Link to="/events" className="btn btn-primary">
            Explore Events <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
}
