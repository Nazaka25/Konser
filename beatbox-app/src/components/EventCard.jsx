import { Calendar, Clock, MapPin, Ticket } from 'lucide-react';
import { Link } from 'react-router-dom';
import './EventCard.css';

export default function EventCard({ event }) {
  
  const getBadgeClass = (status) => {
    switch(status) {
      case 'Selling Fast': return 'badge-selling-fast';
      case 'New Show': return 'badge-new-show';
      case 'Limited Tickets': return 'badge-limited';
      case 'Coming Soon': return 'badge-coming-soon';
      default: return 'badge-new-show';
    }
  };

  return (
    <div className="event-card glass">
      <div className="card-image-wrapper">
        <img src={event.image} alt={event.artist} className="card-image" />
        <div className="card-overlay"></div>
        <div className="card-status-badge">
          <span className={`badge ${getBadgeClass(event.status)}`}>{event.status}</span>
        </div>
      </div>
      
      <div className="card-content">
        <h3 className="card-artist">{event.artist}</h3>
        <p className="card-tour">{event.tourName}</p>
        
        <div className="card-details">
          <div className="detail-item">
            <Calendar size={16} className="detail-icon" />
            <span>{event.date}</span>
          </div>
          <div className="detail-item">
            <Clock size={16} className="detail-icon" />
            <span>{event.time}</span>
          </div>
          <div className="detail-item">
            <MapPin size={16} className="detail-icon" />
            <span>{event.venue}, {event.city}</span>
          </div>
        </div>
        
        <div className="card-footer">
          <div className="card-price-section">
            <span className="price-label">Starts from</span>
            <span className="price-value">{event.price}</span>
          </div>
          
          {event.status === 'Coming Soon' ? (
            <button className="btn btn-outline btn-action">Notify Me</button>
          ) : (
            <Link to={`/events/${event.id}`} className="btn btn-primary btn-action">
              View Details
            </Link>
          )}
        </div>
        
        {event.remainingTickets > 0 && event.remainingTickets <= 150 && (
          <div className="card-tickets-left">
            <Ticket size={14} /> Only {event.remainingTickets} left!
          </div>
        )}
      </div>
    </div>
  );
}
