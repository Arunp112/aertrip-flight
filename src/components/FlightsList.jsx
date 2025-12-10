import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setFlights } from '../store';
import FlightCard from './FlightCard';

const FlightsList = () => {
  const dispatch = useDispatch();
  const filteredFlights = useSelector((state) => state.filteredFlights);
  const loading = useSelector((state) => state.loading);

  useEffect(() => {
    // Fetch flights data from JSON file
    const fetchFlights = async () => {
      try {
        const response = await fetch('/flightData.json');
        if (!response.ok) throw new Error('Failed to fetch');
        const data = await response.json();
        dispatch(setFlights(data.j)); // 'j' array contains flight data
      } catch (error) {
        console.error('Error fetching flights:', error);
      }
    };

    fetchFlights();
  }, [dispatch]);

  if (!filteredFlights || filteredFlights.length === 0) {
    return <div className="text-gray-500">No flights found</div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
      {filteredFlights.map(f => (
        <FlightCard key={f.id} flight={f} />
      ))}
    </div>
  );
};

export default FlightsList;
