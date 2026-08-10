import { Calendar, Clock, MapPin, Ticket } from 'lucide-react';
import './ConcertCard.css';

export default function ConcertCard({ concert }) {
  return (
    <div className="concert-card glass">
      <div className="card-image-wrapper">
        <img src={concert.image} alt={concert.artist} className="card-image" />
        <div className="card-badge">
          <Ticket size={14} />
          {concert.remainingTickets} Left
        </div>
      </div>
      
      <div className="card-content">
        <h3 className="card-artist">{concert.artist}</h3>
        <p className="card-tour">{concert.tourName}</p>
        
        <div className="card-details">
          <div className="detail-item">
            <Calendar size={16} className="detail-icon" />
            <span>{concert.date}</span>
          </div>
          <div className="detail-item">
            <Clock size={16} className="detail-icon" />
            <span>{concert.time}</span>
          </div>
          <div className="detail-item">
            <MapPin size={16} className="detail-icon" />
            <span>{concert.venue}, {concert.city}</span>
          </div>
        </div>
        
        <div className="card-footer">
          <div className="card-price">
            <span className="price-label">Starting from</span>
            <span className="price-value">{concert.price}</span>
          </div>
          <button className="btn btn-primary btn-get-tickets">
            Get Tickets
          </button>
        </div>
      </div>
    </div>
  );
}
