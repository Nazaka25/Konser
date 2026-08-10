import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { BookingProvider } from './context/BookingContext';
import MainLayout from './layouts/MainLayout';
import AuthLayout from './layouts/AuthLayout';
import Home from './pages/Home';
import Events from './pages/Events';
import EventDetail from './pages/EventDetail';
import Artists from './pages/Artists';
import MyTickets from './pages/MyTickets';
import Login from './pages/Login';
import Register from './pages/Register';
import Checkout from './pages/Checkout';
import Payment from './pages/Payment';
import PaymentSuccess from './pages/PaymentSuccess';
import Profile from './pages/Profile';
import TicketModal from './components/TicketModal';

function App() {
  return (
    <BookingProvider>
      <BrowserRouter>
        <Routes>
          {/* Main Application Routes */}
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/events" element={<Events />} />
            <Route path="/events/:id" element={<EventDetail />} />
            <Route path="/artists" element={<Artists />} />
            <Route path="/my-tickets" element={<MyTickets />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/payment/success" element={<PaymentSuccess />} />
            <Route path="/profile" element={<Profile />}>
              <Route path="ticket/:id" element={<TicketModal />} />
            </Route>
          </Route>

          {/* Authentication Routes */}
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          {/* Catch-all Route */}
          <Route path="*" element={<MainLayout />}>
            <Route path="*" element={
              <div className="container page-fade-in" style={{paddingTop: '150px', minHeight: '60vh', textAlign: 'center'}}>
                <h1>Coming Soon</h1>
                <p style={{color: 'var(--text-secondary)'}}>This page is under construction.</p>
              </div>
            } />
          </Route>
        </Routes>
      </BrowserRouter>
    </BookingProvider>
  );
}

export default App;
