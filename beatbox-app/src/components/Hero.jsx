import { Search } from 'lucide-react';
import { useState } from 'react';
import './Hero.css';

export default function Hero({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    onSearch(e.target.value);
  };

  return (
    <section className="hero-section">
      <div className="hero-overlay"></div>
      
      {/* 
        This is a placeholder background. 
        In production, this would be an actual stage concert photo or a generated AI image.
      */}
      <div 
        className="hero-background" 
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1470229722913-7c092fb27b68?q=80&w=2000&auto=format&fit=crop')` }}
      ></div>

      <div className="container hero-container">
        <div className="hero-content page-fade-in">
          <h1 className="hero-headline">
            <span className="text-white">FEEL EVERY </span>
            <span className="text-orange">BEAT.</span><br />
            <span className="text-white">BOOK EVERY </span>
            <span className="text-blue">GIG.</span>
          </h1>
          
          <p className="hero-subheadline">
            Discover the best Indonesian indie, pop rock, alternative, and surf rock concerts. 
            Book official tickets quickly and securely.
          </p>
          
          <div className="hero-buttons">
            <a href="#events" className="btn btn-primary btn-lg">Explore Events</a>
            <a href="/artists" className="btn btn-outline btn-lg">View Artists</a>
          </div>

          <div className="hero-search-wrapper glass">
            <Search className="search-icon" size={24} />
            <input 
              type="text" 
              className="hero-search-input" 
              placeholder="Search artist, concert, city or venue..." 
              value={searchTerm}
              onChange={handleSearchChange}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
