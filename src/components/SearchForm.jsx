import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { setRoute, setSearchDate, setPassengers } from '../store';

const SearchForm = ({ routes = [], onSearch }) => {
  const dispatch = useDispatch();
  const [from, setFrom] = useState('Mumbai');
  const [to, setTo] = useState('Delhi');
  const [date, setDate] = useState('2025-12-09');
  const [passengers, setPassengers] = useState(1);
  const [returnDate, setReturnDate] = useState('');

  // Get available departure cities
  const departureCities = [...new Set(routes.map(r => r.from))];
  
  // Get available destination cities based on selected departure
  const destinationCities = routes
    .filter(r => r.from === from)
    .map(r => r.to);

  const handleSwap = () => {
    setFrom(to);
    setTo(from);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    
    // Find the route ID
    const selectedRoute = routes.find(r => r.from === from && r.to === to);
    
    if (selectedRoute) {
      dispatch(setRoute(selectedRoute.id));
      dispatch(setSearchDate(date));
      dispatch(setPassengers(passengers));
      
      if (onSearch) {
        onSearch({
          from,
          to,
          date,
          passengers,
          returnDate,
          routeId: selectedRoute.id
        });
      }
    }
  };

  return (
    <div className="bg-gradient-to-r from-teal-500 via-teal-400 to-cyan-400 rounded-lg p-6 shadow-lg mb-6">
      <form onSubmit={handleSearch} className="space-y-4">
        {/* Route Selection Row */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-end">
          {/* From */}
          <div>
            <label className="block text-white text-sm font-semibold mb-2">From</label>
            <select
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-white/30 bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white"
            >
              {departureCities.map(city => (
                <option key={city} value={city} className="text-gray-900">{city}</option>
              ))}
            </select>
          </div>

          {/* Swap Button */}
          <div className="flex justify-center">
            <button
              type="button"
              onClick={handleSwap}
              className="bg-white/20 hover:bg-white/30 text-white rounded-full p-3 transition-all duration-200 transform hover:scale-110"
              title="Swap departure and destination"
            >
              ⇄
            </button>
          </div>

          {/* To */}
          <div>
            <label className="block text-white text-sm font-semibold mb-2">To</label>
            <select
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-white/30 bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white disabled:opacity-50"
              disabled={destinationCities.length === 0}
            >
              <option value="">Select destination</option>
              {destinationCities.map(city => (
                <option key={city} value={city} className="text-gray-900">{city}</option>
              ))}
            </select>
          </div>

          {/* Date */}
          <div>
            <label className="block text-white text-sm font-semibold mb-2">Depart</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              min="2025-12-09"
              max="2025-12-31"
              className="w-full px-4 py-2 rounded-lg border border-white/30 bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white"
            />
          </div>

          {/* Passengers */}
          <div>
            <label className="block text-white text-sm font-semibold mb-2">Passengers</label>
            <select
              value={passengers}
              onChange={(e) => setPassengers(Number(e.target.value))}
              className="w-full px-4 py-2 rounded-lg border border-white/30 bg-white/10 text-white focus:outline-none focus:ring-2 focus:ring-white"
            >
              {[1, 2, 3, 4, 5, 6].map(num => (
                <option key={num} value={num} className="text-gray-900">{num} {num === 1 ? 'Passenger' : 'Passengers'}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Return Date (Optional) */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          <div className="md:col-span-3">
            <label className="flex items-center text-white text-sm font-semibold gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={!!returnDate}
                onChange={(e) => setReturnDate(e.target.checked ? date : '')}
                className="w-4 h-4 rounded cursor-pointer"
              />
              Round Trip
            </label>
          </div>
          {returnDate && (
            <div className="md:col-span-2">
              <label className="block text-white text-sm font-semibold mb-2">Return Date</label>
              <input
                type="date"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                min={date}
                max="2025-12-31"
                className="w-full px-4 py-2 rounded-lg border border-white/30 bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white"
              />
            </div>
          )}
        </div>

        {/* Search Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="bg-white text-teal-600 font-bold py-3 px-8 rounded-lg hover:bg-opacity-90 transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            🔍 Search Flights
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchForm;
