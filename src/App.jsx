import React, { useState, useEffect } from 'react';
import { Provider } from 'react-redux';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Filters from './components/Filters';
import FlightsList from './components/FlightsList';
import SearchForm from './components/SearchForm';
import Hotel from './components/Hotel';
import Visa from './components/Visa';
import Holidays from './components/Holidays';
import store from './store';
import './App.css';

function Home() {
  const [routes, setRoutes] = useState([]);
  const [searchInfo, setSearchInfo] = useState({
    from: 'Mumbai',
    to: 'Delhi',
    date: '2025-12-09',
    passengers: 1,
  });

  useEffect(() => {
    // Fetch routes from flightData.json
    fetch('/flightData.json')
      .then(res => res.json())
      .then(data => setRoutes(data.routes || []))
      .catch(err => console.error('Error loading routes:', err));
  }, []);

  const handleSearch = (searchParams) => {
    setSearchInfo({
      from: searchParams.from,
      to: searchParams.to,
      date: searchParams.date,
      passengers: searchParams.passengers,
    });
  };

  const formatDisplayDate = (dateString) => {
    const date = new Date(dateString + 'T00:00:00');
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <main className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        <SearchForm routes={routes} onSearch={handleSearch} />

        <div className="mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Flights from {searchInfo.from} to {searchInfo.to}</h2>
                <p className="text-gray-600 mt-1">Depart: {formatDisplayDate(searchInfo.date)} • {searchInfo.passengers} {searchInfo.passengers === 1 ? 'Passenger' : 'Passengers'}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <Filters />
          </div>
          <div className="lg:col-span-3">
            <FlightsList />
          </div>
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <Provider store={store}>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/hotel" element={<Hotel />} />
        <Route path="/visa" element={<Visa />} />
        <Route path="/holidays" element={<Holidays />} />
      </Routes>
    </Provider>
  );
}

export default App;
