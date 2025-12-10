import React, { useState } from 'react';

const Hotel = () => {
  const [searchParams, setSearchParams] = useState({
    destination: 'Delhi',
    checkIn: '2025-12-09',
    checkOut: '2025-12-12',
    guests: 2,
    rooms: 1,
  });

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Hotel search:', searchParams);
    // Hotel search logic would go here
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold">🏨 Find Your Perfect Hotel</h1>
          <p className="mt-2 text-indigo-100">Best deals on hotels worldwide</p>
        </div>
      </div>

      {/* Search Form */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg p-8 shadow-lg mb-12">
          <form onSubmit={handleSearch} className="space-y-6">
            {/* Main Search Fields */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
              {/* Destination */}
              <div>
                <label className="block text-white text-sm font-semibold mb-2">Destination</label>
                <input
                  type="text"
                  placeholder="Where to?"
                  value={searchParams.destination}
                  onChange={(e) => setSearchParams({...searchParams, destination: e.target.value})}
                  className="w-full px-4 py-2 rounded-lg border border-white/30 bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white"
                />
              </div>

              {/* Check-in */}
              <div>
                <label className="block text-white text-sm font-semibold mb-2">Check-in</label>
                <input
                  type="date"
                  value={searchParams.checkIn}
                  onChange={(e) => setSearchParams({...searchParams, checkIn: e.target.value})}
                  className="w-full px-4 py-2 rounded-lg border border-white/30 bg-white/10 text-white focus:outline-none focus:ring-2 focus:ring-white"
                />
              </div>

              {/* Check-out */}
              <div>
                <label className="block text-white text-sm font-semibold mb-2">Check-out</label>
                <input
                  type="date"
                  value={searchParams.checkOut}
                  onChange={(e) => setSearchParams({...searchParams, checkOut: e.target.value})}
                  className="w-full px-4 py-2 rounded-lg border border-white/30 bg-white/10 text-white focus:outline-none focus:ring-2 focus:ring-white"
                />
              </div>

              {/* Guests */}
              <div>
                <label className="block text-white text-sm font-semibold mb-2">Guests</label>
                <select
                  value={searchParams.guests}
                  onChange={(e) => setSearchParams({...searchParams, guests: Number(e.target.value)})}
                  className="w-full px-4 py-2 rounded-lg border border-white/30 bg-white/10 text-white focus:outline-none focus:ring-2 focus:ring-white"
                >
                  {[1, 2, 3, 4, 5, 6].map(num => (
                    <option key={num} value={num} className="text-gray-900">{num}</option>
                  ))}
                </select>
              </div>

              {/* Rooms */}
              <div>
                <label className="block text-white text-sm font-semibold mb-2">Rooms</label>
                <select
                  value={searchParams.rooms}
                  onChange={(e) => setSearchParams({...searchParams, rooms: Number(e.target.value)})}
                  className="w-full px-4 py-2 rounded-lg border border-white/30 bg-white/10 text-white focus:outline-none focus:ring-2 focus:ring-white"
                >
                  {[1, 2, 3, 4, 5].map(num => (
                    <option key={num} value={num} className="text-gray-900">{num}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Search Button */}
            <div className="flex justify-end">
              <button
                type="submit"
                className="bg-white text-indigo-600 font-bold py-3 px-8 rounded-lg hover:bg-opacity-90 transition-all duration-200 transform hover:scale-105 shadow-lg"
              >
                🔍 Search Hotels
              </button>
            </div>
          </form>
        </div>

        {/* Featured Hotels Grid */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Featured Hotels</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { id: 1, name: 'Grand Hotel Delhi', price: 5999, rating: 4.8, image: '🏨' },
              { id: 2, name: 'Luxury Resorts Mumbai', price: 7499, rating: 4.6, image: '🏛️' },
              { id: 3, name: 'Budget Inn Bangalore', price: 2999, rating: 4.2, image: '🏠' },
            ].map(hotel => (
              <div key={hotel.id} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <div className="bg-gradient-to-r from-indigo-400 to-purple-500 h-48 flex items-center justify-center text-6xl">
                  {hotel.image}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900">{hotel.name}</h3>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-2xl font-bold text-indigo-600">₹{hotel.price.toLocaleString()}</span>
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-400">⭐</span>
                      <span className="font-semibold text-gray-700">{hotel.rating}</span>
                    </div>
                  </div>
                  <button className="w-full mt-4 bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hotel;
