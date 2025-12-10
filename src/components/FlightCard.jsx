import React, { useState } from 'react';
import { formatTime, formatDuration, formatPrice } from '../utils/helpers';

const FlightCard = ({ flight }) => {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleBook = () => {
    setOpen(true);
  };

  const confirmBooking = () => {
    const booking = {
      id: flight.id || `${flight.fr}-${flight.to}-${Date.now()}`,
      airline: flight.al,
      from: flight.fr,
      to: flight.to,
      depart: flight.dt,
      arrive: flight.at,
      price: flight.farepr,
      name,
      email,
      bookedAt: new Date().toISOString(),
    };

    try {
      const existing = JSON.parse(localStorage.getItem('aertrip_bookings') || '[]');
      existing.push(booking);
      localStorage.setItem('aertrip_bookings', JSON.stringify(existing));
      alert('Booking confirmed!');
      setOpen(false);
      setName('');
      setEmail('');
    } catch (err) {
      console.error('Failed to save booking', err);
      alert('Could not save booking.');
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 p-4 md:p-6 border border-gray-100">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-4">
        <div className="flex-shrink-0 w-full md:w-28 text-center">
          <div className="w-20 h-20 mx-auto bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
            {flight.al?.charAt(0) || 'A'}
          </div>
          <p className="text-xs font-semibold text-gray-600 mt-2">{flight.al}</p>
        </div>

        <div className="flex-1 w-full">
          <div className="flex items-center justify-between gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">{formatTime(flight.dt)}</p>
              <p className="text-sm font-medium text-gray-600 mt-1">{flight.fr}</p>
            </div>

            <div className="flex-1 flex flex-col items-center px-4">
              <p className="text-sm text-gray-500 font-medium">{formatDuration(flight.ft)}</p>
              <div className="relative w-full flex items-center mt-2">
                <div className="flex-1 h-1 bg-gradient-to-r from-primary to-primary bg-opacity-50"></div>
                <div className="w-3 h-3 bg-primary rounded-full absolute left-1/2 transform -translate-x-1/2"></div>
                <span className="absolute right-0 text-primary font-bold">→</span>
              </div>
            </div>

            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">{formatTime(flight.at)}</p>
              <p className="text-sm font-medium text-gray-600 mt-1">{flight.to}</p>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3">
            <div className="flex gap-4 text-xs text-gray-500">
              <span className="flex items-center gap-1">✓ Non Stop</span>
              <span className="flex items-center gap-1">🧳 1 Pc Luggage</span>
            </div>

            <div className="text-right">
              <p className="text-xs text-gray-500 font-medium">Starting at</p>
              <p className="text-2xl md:text-3xl font-bold text-primary">{formatPrice(flight.farepr)}</p>
              <button onClick={handleBook} className="mt-3 px-5 py-2 bg-primary text-white rounded-lg hover:bg-opacity-90 transition font-semibold text-sm">
                Book Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6">
            <h3 className="text-lg font-bold mb-3">Confirm Booking</h3>
            <p className="text-sm text-gray-600 mb-4">{flight.al} • {flight.fr} → {flight.to} • {formatPrice(flight.farepr)}</p>

            <label className="block text-sm font-medium text-gray-700">Name</label>
            <input value={name} onChange={e => setName(e.target.value)} className="mt-1 mb-3 w-full border rounded px-3 py-2" />

            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input value={email} onChange={e => setEmail(e.target.value)} className="mt-1 mb-4 w-full border rounded px-3 py-2" />

            <div className="flex items-center justify-end gap-3">
              <button onClick={() => setOpen(false)} className="px-4 py-2 rounded border">Cancel</button>
              <button onClick={confirmBooking} className="px-4 py-2 bg-primary text-white rounded">Confirm</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FlightCard;
