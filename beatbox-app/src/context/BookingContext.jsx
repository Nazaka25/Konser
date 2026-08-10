import { createContext, useContext, useState } from 'react';

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const [booking, setBooking] = useState({
    // Event Info
    event: null,
    // Selected Ticket
    selectedTicket: null,
    ticketQty: 1,
    // Buyer Info (from Checkout page)
    buyer: {
      fullName: '',
      identityNumber: '',
      email: '',
      countryCode: '+62',
      phone: '',
    },
    // Order
    bookingId: null,
    paymentStatus: null, // null | 'pending' | 'success' | 'failed'
  });

  const updateBooking = (data) => {
    setBooking(prev => ({ ...prev, ...data }));
  };

  const resetBooking = () => {
    setBooking({
      event: null,
      selectedTicket: null,
      ticketQty: 1,
      buyer: { fullName: '', identityNumber: '', email: '', countryCode: '+62', phone: '' },
      bookingId: null,
      paymentStatus: null,
    });
  };

  // Derived values
  const serviceFee = 25000;
  const tax = booking.selectedTicket
    ? Math.round(booking.selectedTicket.price * booking.ticketQty * 0.11)
    : 0;
  const subtotal = booking.selectedTicket
    ? booking.selectedTicket.price * booking.ticketQty
    : 0;
  const grandTotal = subtotal + serviceFee + tax;

  return (
    <BookingContext.Provider
      value={{ booking, updateBooking, resetBooking, serviceFee, tax, subtotal, grandTotal }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBooking must be used within a BookingProvider');
  return ctx;
}
