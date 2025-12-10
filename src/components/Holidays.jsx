import React, { useState } from 'react';

const Holidays = () => {
  const [selectedPackage, setSelectedPackage] = useState(null);

  const holidayPackages = [
    {
      id: 1,
      destination: 'Bali Bliss',
      location: 'Bali, Indonesia',
      days: 5,
      nights: 4,
      price: 45000,
      rating: 4.8,
      image: '🏝️',
      highlights: ['Beach resorts', 'Spa & Yoga', 'Water sports', 'Local cuisine'],
      includes: ['Flights', 'Hotel', '3 meals', 'Tours'],
    },
    {
      id: 2,
      destination: 'Goa Paradise',
      location: 'Goa, India',
      days: 4,
      nights: 3,
      price: 25000,
      rating: 4.5,
      image: '🏖️',
      highlights: ['Beach parties', 'Water sports', 'Nightlife', 'Local markets'],
      includes: ['Flights', 'Hotel', '2 meals', 'Beach tours'],
    },
    {
      id: 3,
      destination: 'Swiss Alps',
      location: 'Switzerland',
      days: 7,
      nights: 6,
      price: 120000,
      rating: 4.9,
      image: '🏔️',
      highlights: ['Mountain views', 'Hiking trails', 'Scenic trains', 'Adventure sports'],
      includes: ['Flights', '5-star hotel', 'All meals', 'Guide & tours'],
    },
    {
      id: 4,
      destination: 'Dubai Extravaganza',
      location: 'Dubai, UAE',
      days: 5,
      nights: 4,
      price: 65000,
      rating: 4.7,
      image: '🏙️',
      highlights: ['Desert safari', 'Shopping', 'Burj Khalifa', 'Beach clubs'],
      includes: ['Flights', '5-star hotel', 'All meals', 'Activities'],
    },
    {
      id: 5,
      destination: 'Maldives Escape',
      location: 'Maldives',
      days: 6,
      nights: 5,
      price: 95000,
      rating: 4.9,
      image: '🌴',
      highlights: ['Water bungalows', 'Snorkeling', 'Island hopping', 'Sunset cruises'],
      includes: ['Flights', 'Overwater bungalow', 'All meals', 'Water sports'],
    },
    {
      id: 6,
      destination: 'Nepal Adventure',
      location: 'Nepal',
      days: 5,
      nights: 4,
      price: 35000,
      rating: 4.6,
      image: '🏔️',
      highlights: ['Everest views', 'Trekking', 'Buddhist temples', 'Local culture'],
      includes: ['Flights', 'Hotel', '3 meals', 'Guided treks'],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold">🌍 Holiday Packages</h1>
          <p className="mt-2 text-green-100">Discover unforgettable travel experiences</p>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Destination</label>
              <input
                type="text"
                placeholder="Search destinations..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Budget Range</label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                <option>All</option>
                <option>Below 50,000</option>
                <option>50,000 - 100,000</option>
                <option>Above 100,000</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Duration</label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                <option>All</option>
                <option>3-4 days</option>
                <option>5-6 days</option>
                <option>7+ days</option>
              </select>
            </div>
            <div className="flex items-end">
              <button className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition">
                🔍 Search
              </button>
            </div>
          </div>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {holidayPackages.map(pkg => (
            <div
              key={pkg.id}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
              onClick={() => setSelectedPackage(selectedPackage?.id === pkg.id ? null : pkg)}
            >
              {/* Image Section */}
              <div className="bg-gradient-to-r from-green-400 to-emerald-500 h-40 flex items-center justify-center text-6xl">
                {pkg.image}
              </div>

              {/* Content Section */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{pkg.destination}</h3>
                  <p className="text-gray-600 text-sm">{pkg.location}</p>
                </div>

                {/* Duration & Rating */}
                <div className="flex items-center justify-between">
                  <div className="bg-blue-50 px-3 py-2 rounded-lg">
                    <p className="text-xs text-gray-600">Duration</p>
                    <p className="font-bold text-blue-600">{pkg.days}D/{pkg.nights}N</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-yellow-400 text-xl">⭐</span>
                    <span className="font-bold text-gray-900">{pkg.rating}</span>
                  </div>
                </div>

                {/* Price */}
                <div className="border-t border-gray-200 pt-4">
                  <p className="text-sm text-gray-600 mb-1">Starting from</p>
                  <p className="text-3xl font-bold text-green-600">₹{pkg.price.toLocaleString()}</p>
                  <p className="text-xs text-gray-500 mt-1">per person</p>
                </div>

                {/* Book Button */}
                <button className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition">
                  View Details
                </button>
              </div>

              {/* Expanded Details */}
              {selectedPackage?.id === pkg.id && (
                <div className="bg-gray-50 p-4 border-t border-gray-200 space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Highlights:</h4>
                    <ul className="grid grid-cols-2 gap-2">
                      {pkg.highlights.map((highlight, idx) => (
                        <li key={idx} className="text-sm text-gray-700 flex items-center gap-2">
                          <span className="text-green-500">🎯</span> {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Includes:</h4>
                    <ul className="space-y-1">
                      {pkg.includes.map((item, idx) => (
                        <li key={idx} className="text-sm text-gray-700 flex items-center gap-2">
                          <span className="text-green-500">✓</span> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition">
                    Book Now
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Why Choose Us */}
        <div className="mt-16 bg-white rounded-xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Why Choose Our Holidays?</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { icon: '💰', title: 'Best Prices', desc: 'Competitive rates guaranteed' },
              { icon: '🛡️', title: 'Safe & Secure', desc: 'Trusted by millions' },
              { icon: '🎯', title: 'Customizable', desc: 'Tailor packages to your needs' },
              { icon: '🤝', title: '24/7 Support', desc: 'Always here to help you' },
            ].map((feature, idx) => (
              <div key={idx} className="text-center p-4 hover:bg-gray-50 rounded-lg transition">
                <div className="text-4xl mb-3">{feature.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Holidays;
