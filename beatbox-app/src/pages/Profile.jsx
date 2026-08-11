import { useState, useEffect } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { Pencil, MapPin, Filter, Download } from 'lucide-react';
import './Profile.css';

import { orderService, authService } from '../services/api';

export default function Profile() {
  const [activeTab, setActiveTab] = useState('PURCHASE HISTORY');
  const [orders, setOrders] = useState([]);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('beatbox_token');
    navigate('/');
    window.location.reload();
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    
    const fetchProfileData = async () => {
      try {
        const userRes = await authService.me();
        setUser(userRes.data);

        const ordersRes = await orderService.getAll();
        
        // Map backend orders to frontend format
        const mappedOrders = ordersRes.data.map(order => {
          const firstItem = order.items && order.items[0] ? order.items[0] : null;
          const event = firstItem?.category?.event;
          
          return {
            id: order.order_code,
            title: event?.name || 'Event Ticket',
            venue: event?.venue || 'Venue',
            city: '',
            image: event?.artist?.image || 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=400&auto=format&fit=crop',
            date: `Ordered on ${new Date(order.created_at).toLocaleDateString()}`,
            status: order.status === 'verified' ? `${order.items.reduce((acc, item) => acc + item.quantity, 0)} TICKETS` : order.status.toUpperCase(),
            statusType: order.status === 'verified' ? 'active' : (order.status === 'pending' ? 'pending' : 'completed'),
            price: `Rp${Number(order.total_amount).toLocaleString('id-ID')}`,
            action: order.status === 'verified' ? 'View Ticket' : 'View Details',
            link: order.status === 'verified' ? `/profile/ticket/${order.order_code}` : '#'
          };
        });
        
        setOrders(mappedOrders);
      } catch (e) {
        console.error(e);
      }
    };
    
    fetchProfileData();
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
              <h1 className="profile-name">{user ? user.name : 'Loading...'}</h1>
              <p className="profile-email">{user ? user.email : 'Loading...'}</p>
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
          <button className="tab-btn tab-logout" onClick={handleLogout}>LOGOUT</button>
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
              {orders.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '2rem' }}>No recent orders.</div>
              ) : (
                orders.map((order) => (
                  <div key={order.id} className="order-card glass">
                    
                    <div className="order-info-group">
                      <div className="order-img-wrapper">
                        <img src={order.image} alt={order.title} className="order-img" />
                      </div>
                      <div className="order-details">
                        <h3 className="order-title">{order.title}</h3>
                        <p className="order-venue">
                          <MapPin size={12} /> {order.venue}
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
                ))
              )}
            </div>
          </div>
        )}

      </div>
      
      {/* Renders TicketModal if route is /profile/ticket/:id */}
      <Outlet />
    </div>
  );
}
