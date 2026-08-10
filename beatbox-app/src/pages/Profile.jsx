import { useState, useEffect } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { Pencil, MapPin, Filter, Download } from 'lucide-react';
import './Profile.css';

const RECENT_ORDERS = [
  {
    id: 'BBX-9921-X',
    title: 'The Panturas: Galeso Tour 2024',
    venue: 'Basket Hall Senayan',
    city: 'Jakarta',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=400&auto=format&fit=crop',
    date: 'Ordered Mar 12, 2024',
    status: '2 TICKETS',
    statusType: 'active',
    price: 'Rp450.000',
    action: 'View Ticket',
    link: '/profile/ticket/BBX-9921-X'
  },
  {
    id: 'BBX-1022-Y',
    title: 'Reality Club Indo Tour',
    venue: 'Saparua Park',
    city: 'Bandung',
    image: 'https://images.unsplash.com/photo-1540039155732-6761b54cb9f3?q=80&w=400&auto=format&fit=crop',
    date: 'Ordered Jan 05, 2024',
    status: 'COMPLETED',
    statusType: 'completed',
    price: 'Rp325.000',
    action: 'View Details',
    link: '#' // Usually would go to a past order detail
  }
];

export default function Profile() {
  const [activeTab, setActiveTab] = useState('PURCHASE HISTORY');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="profile-page page-fade-in">
      <div className="container profile-container">
        
        {/* Hero Section */}
        <div className="profile-hero">
          <div className="profile-info">
            <div className="profile-avatar-wrapper">
              <img 
                src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop" 
                alt="Budi Santoso" 
                className="profile-avatar"
              />
              <button className="profile-edit-btn" aria-label="Edit Profile">
                <Pencil size={14} />
              </button>
            </div>
            
            <div className="profile-details">
              <span className="vip-badge">VIP MEMBER</span>
              <h1 className="profile-name">Budi Santoso</h1>
              <p className="profile-email">budi.rock@indie.id</p>
            </div>
          </div>
          
          <div className="profile-stats">
            <div className="stat-box">
              <span className="stat-value">12</span>
              <span className="stat-label">Events</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-box">
              <span className="stat-value">48</span>
              <span className="stat-label">Artists</span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="profile-tabs">
          {['PURCHASE HISTORY', 'FAVORITES', 'PAYMENT METHODS', 'ACCOUNT SETTINGS'].map(tab => (
            <button 
              key={tab}
              className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
          <button className="tab-btn tab-logout">LOGOUT</button>
        </div>

        {/* Tab Content */}
        {activeTab === 'PURCHASE HISTORY' && (
          <div className="tab-content">
            <div className="section-header">
              <h2 className="section-title">Recent Orders</h2>
              <div className="section-actions">
                <button className="icon-btn" aria-label="Filter"><Filter size={18} /></button>
                <button className="icon-btn" aria-label="Download"><Download size={18} /></button>
              </div>
            </div>

            <div className="orders-list">
              {RECENT_ORDERS.map((order) => (
                <div key={order.id} className="order-card glass">
                  
                  <div className="order-info-group">
                    <div className="order-img-wrapper">
                      <img src={order.image} alt={order.title} className="order-img" />
                    </div>
                    <div className="order-details">
                      <h3 className="order-title">{order.title}</h3>
                      <p className="order-venue">
                        <MapPin size={12} /> {order.venue}, {order.city}
                      </p>
                      <div className="order-meta">
                        <span className={`ticket-badge ${order.statusType}`}>
                          {order.status}
                        </span>
                        <span className="order-date">{order.date}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="order-actions-group">
                    <span className="order-price">{order.price}</span>
                    <Link 
                      to={order.link} 
                      className={`btn btn-sm ${order.statusType === 'active' ? 'btn-primary' : 'btn-secondary'}`}
                    >
                      {order.action}
                    </Link>
                  </div>
                  
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
      
      {/* Renders TicketModal if route is /profile/ticket/:id */}
      <Outlet />
    </div>
  );
}
