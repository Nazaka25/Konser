import { useState, useEffect } from 'react';
import Hero from '../components/Hero';
import ConcertCard from '../components/ConcertCard';
import TrustBadges from '../components/TrustBadges';
import { eventService } from '../services/api';
import './Home.css';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setIsLoading(true);
        // Map search term to API request
        const params = { search: searchTerm };
        const response = await eventService.getAll(params);
        setEvents(response.data.data || response.data);
        setError(null);
      } catch (err) {
        console.error('Failed to fetch events:', err);
        setError('Cannot connect to the BEATBOX backend API. Ensure it is running.');
      } finally {
        setIsLoading(false);
      }
    };

    const timeoutId = setTimeout(() => {
      fetchEvents();
    }, 300);
    return () => clearTimeout(timeoutId);
  }, [searchTerm]);

  const filteredConcerts = events;

  return (
    <div className="home-page">
      <Hero onSearch={setSearchTerm} />
      
      <section id="events" className="featured-events container page-fade-in">
        <div className="section-header">
          <h2 className="section-title">Featured Concerts</h2>
          {searchTerm && (
            <p className="search-results-text">
              Showing results for "{searchTerm}" ({filteredConcerts.length})
            </p>
          )}
        </div>
        
        {isLoading ? (
          <div className="no-results glass" style={{ textAlign: 'center', padding: '3rem' }}>
            <h3>Loading Featured Concerts...</h3>
          </div>
        ) : error ? (
          <div className="no-results glass" style={{ textAlign: 'center', padding: '3rem', borderColor: 'var(--status-danger)' }}>
            <h3 style={{ color: 'var(--status-danger)' }}>Connection Error</h3>
            <p>{error}</p>
          </div>
        ) : filteredConcerts.length > 0 ? (
          <div className="concerts-grid">
            {filteredConcerts.map((concert) => (
              // Map database fields to the ConcertCard expected props
              <ConcertCard 
                key={concert.id} 
                concert={{
                  id: concert.slug || concert.id,
                  artist: concert.artist?.name || 'Artist',
                  tourName: concert.title,
                  date: concert.event_date,
                  venue: concert.venue?.name || 'Venue',
                  city: concert.venue?.city || 'City',
                  price: 450000, // Price usually comes from min ticket category
                  image: concert.banner || 'https://images.unsplash.com/photo-1540039155732-6761b54cb9f3?q=80&w=800&auto=format&fit=crop',
                  category: concert.artist?.genre || 'Indie'
                }} 
              />
            ))}
          </div>
        ) : (
          <div className="no-results glass">
            <h3>No concerts found</h3>
            <p>We couldn't find any events matching your search. Try adjusting your keywords.</p>
          </div>
        )}
      </section>

      <TrustBadges />
    </div>
  );
}
