import { useState, useEffect } from 'react';
import { Search, MapPin, Calendar as CalendarIcon, ChevronDown, Check, Star, FilterX } from 'lucide-react';
import EventCard from '../components/EventCard';
import { eventService } from '../services/api';
import './Events.css';

export default function Events() {
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All Events');

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setIsLoading(true);
        // We'll pass the search term and category to the API
        // if category is 'All Events', pass empty string
        const params = {
          search: searchTerm,
          genre: activeCategory !== 'All Events' ? activeCategory : ''
        };
        const response = await eventService.getAll(params);
        setEvents(response.data.data || response.data); // Support pagination wrapper or plain array
        setError(null);
      } catch (err) {
        console.error('Failed to fetch events:', err);
        setError('Failed to connect to the BEATBOX backend. Please ensure the Laravel API is running.');
      } finally {
        setIsLoading(false);
      }
    };

    // Add a small debounce if search term changes rapidly
    const timeoutId = setTimeout(() => {
      fetchEvents();
    }, 300);
    return () => clearTimeout(timeoutId);
  }, [searchTerm, activeCategory]);

  const categories = [
    { name: 'All Events', count: 42},
    { name: 'Alternative', count: 12},
    { name: 'Indie Rock', count: 18},
    { name: 'Surf Rock', count: 5},
    { name: 'Post-Punk', count: 7},
    { name: 'Pop Rock', count: 0}
  ];

  // Filtering is now largely handled by the API, but we keep this variable for consistency
  const filteredEvents = events;

  return (
    <div className="explore-events-page page-fade-in">
      
      {/* Hero Section */}
      <section className="events-hero">
        <div className="events-hero-overlay"></div>
        <div className="container events-hero-content">
          <h1 className="events-hero-title">Explore Events</h1>
          <p className="events-hero-subtitle">
            Discover upcoming indie, pop rock, surf rock, alternative, and post-punk concerts happening across Indonesia.
          </p>
        </div>
      </section>

      {/* Advanced Search Toolbar */}
      <div className="search-toolbar-wrapper">
        <div className="container">
          <div className="search-toolbar glass">
            
            <div className="toolbar-input-group">
              <Search className="toolbar-icon" size={20} />
              <input 
                type="text" 
                placeholder="Search artists, venues, or cities..." 
                className="toolbar-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="toolbar-divider"></div>

            <div className="toolbar-select-group">
              <MapPin className="toolbar-icon" size={20} />
              <select className="toolbar-select">
                <option value="all">All Cities</option>
                <option value="jakarta">Jakarta</option>
                <option value="bandung">Bandung</option>
                <option value="yogyakarta">Yogyakarta</option>
                <option value="surabaya">Surabaya</option>
                <option value="semarang">Semarang</option>
                <option value="tangerang">Tangerang</option>
                <option value="malang">Malang</option>
                <option value="bali">Bali</option>
              </select>
              <ChevronDown className="toolbar-chevron" size={16} />
            </div>

            <div className="toolbar-divider"></div>

            <div className="toolbar-select-group">
              <CalendarIcon className="toolbar-icon" size={20} />
              <input type="text" placeholder="mm/dd/yyyy" className="toolbar-input date-input" />
            </div>

            <div className="toolbar-divider"></div>

            <div className="toolbar-select-group">
              <span className="sort-label">Sort By:</span>
              <select className="toolbar-select">
                <option value="soonest">Soonest</option>
                <option value="latest">Latest</option>
                <option value="price-low">Lowest Price</option>
                <option value="price-high">Highest Price</option>
                <option value="popular">Most Popular</option>
              </select>
              <ChevronDown className="toolbar-chevron" size={16} />
            </div>

            <div className="toolbar-actions">
              <button className="btn btn-primary toolbar-btn">Search</button>
              <button className="btn btn-secondary toolbar-btn btn-icon" aria-label="Reset Filters" onClick={() => setSearchTerm('')}>
                <FilterX size={20} />
              </button>
            </div>
            
          </div>
        </div>
      </div>

      {/* Main Layout */}
      <div className="container main-layout-container">
        <div className="layout-sidebar">
          
          {/* Categories Card */}
          <div className="sidebar-card glass">
            <h3 className="sidebar-title">Explore Categories</h3>
            <ul className="category-list">
              {categories.map((cat) => (
                <li key={cat.name}>
                  <button 
                    className={`category-item ${activeCategory === cat.name ? 'active' : ''}`}
                    onClick={() => setActiveCategory(cat.name)}
                  >
                    <span className="cat-left">
                      <span className="cat-icon">{cat.icon}</span>
                      {cat.name}
                    </span>
                    <span className="cat-count">{cat.count}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Members Only Card */}
          <div className="sidebar-card premium-card">
            <div className="premium-header">
              <Star className="premium-icon" size={20} />
              <span className="premium-badge">Members Only</span>
            </div>
            <h3 className="premium-title">Beatbox+</h3>
            <p className="premium-desc">
              Become a Beatbox+ member to enjoy exclusive ticket presales, early access, priority queue, and members-only events.
            </p>
            <ul className="premium-benefits">
              <li><Check size={16} className="check-icon" /> Early Access</li>
              <li><Check size={16} className="check-icon" /> Exclusive Presales</li>
              <li><Check size={16} className="check-icon" /> Priority Queue</li>
              <li><Check size={16} className="check-icon" /> Members Discount</li>
            </ul>
            <button className="btn btn-block premium-btn">Join Beatbox+</button>
          </div>
          
        </div>
        
        <div className="layout-content">
          <div className="content-header">
            <h2 className="section-title">Upcoming Shows</h2>
            <span className="results-count">Showing {filteredEvents.length} events</span>
          </div>

          {isLoading ? (
            <div className="no-events glass" style={{ textAlign: 'center', padding: '4rem' }}>
              <h3>Loading Events...</h3>
              <p>Fetching the latest concerts from the database.</p>
            </div>
          ) : error ? (
            <div className="no-events glass" style={{ textAlign: 'center', padding: '4rem', borderColor: 'var(--status-danger)' }}>
              <h3 style={{ color: 'var(--status-danger)' }}>Connection Error</h3>
              <p>{error}</p>
            </div>
          ) : filteredEvents.length > 0 ? (
            <div className="events-grid">
              {filteredEvents.map(event => (
                <EventCard key={event.id} event={{
                  id: event.slug || event.id,
                  artist: event.artist?.name || 'Artist',
                  tourName: event.name,
                  date: event.date,
                  time: event.time,
                  venue: event.venue || 'Venue',
                  city: '', // Optional or parse from venue
                  price: 'Rp 500,000', 
                  image: event.artist?.image || 'https://images.unsplash.com/photo-1540039155732-6761b54cb9f3?q=80&w=800&auto=format&fit=crop',
                  status: 'Selling Fast'
                }} />
              ))}
            </div>
          ) : (
            <div className="no-events glass">
              <h3>No events found</h3>
              <p>Try adjusting your search filters.</p>
            </div>
          )}

          {/* Pagination */}
          {filteredEvents.length > 0 && (
            <div className="pagination">
              <button className="page-btn nav-btn" disabled>Previous</button>
              <button className="page-btn active">1</button>
              <button className="page-btn">2</button>
              <button className="page-btn">3</button>
              <button className="page-btn">4</button>
              <button className="page-btn">5</button>
              <span className="page-dots">...</span>
              <button className="page-btn">10</button>
              <button className="page-btn nav-btn">Next</button>
            </div>
          )}
          
        </div>
      </div>
    </div>
  );
}
