import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { formatPrice } from '../utils/helpers';
import { setPriceRange, setSortBy, resetFilters } from '../store';

const Filters = () => {
  const dispatch = useDispatch();
  const filters = useSelector((state) => state.filters);
  const minMaxPrice = useSelector((state) => state.minMaxPrice);
  const filteredFlights = useSelector((state) => state.filteredFlights);
  const totalFlights = useSelector((state) => state.flights.length);

  const [localPriceRange, setLocalPriceRange] = useState(filters.priceRange);

  useEffect(() => {
    setLocalPriceRange(filters.priceRange);
  }, [filters.priceRange]);

  const handlePriceChange = (e, type) => {
    const value = Number(e.target.value);
    const newRange = { ...localPriceRange, [type]: value };
    
    // Ensure min doesn't exceed max and vice versa
    if (type === 'min' && value > localPriceRange.max) {
      newRange.max = value;
    }
    if (type === 'max' && value < localPriceRange.min) {
      newRange.min = value;
    }
    
    setLocalPriceRange(newRange);
  };

  const handlePriceSliderEnd = () => {
    dispatch(setPriceRange(localPriceRange));
  };

  const handleSort = (sortOption) => {
    // Toggle behavior for price sort: clicking price toggles between asc and dsc
    if (sortOption === 'priceAsc') {
      if (filters.sortBy === 'priceAsc') {
        dispatch(setSortBy('priceDsc'));
        return;
      }
      if (filters.sortBy === 'priceDsc') {
        dispatch(setSortBy('priceAsc'));
        return;
      }
      dispatch(setSortBy('priceAsc'));
      return;
    }

    // For other sorts, use the provided key (these are asc variants by design)
    dispatch(setSortBy(sortOption));
  };

  const handleClearFilters = () => {
    dispatch(resetFilters());
  };

  const sortOptions = [
    { 
      key: 'priceAsc', 
      label: 'Price Low to High', 
      icon: '↓',
      description: 'Cheapest first'
    },
    { 
      key: 'durationAsc', 
      label: 'Duration Shortest First', 
      icon: '↓',
      description: 'Quick flights'
    },
    { 
      key: 'departEarliestAsc', 
      label: 'Depart Earliest First', 
      icon: '↓',
      description: 'Early morning'
    },
    { 
      key: 'arrivalEarliestAsc', 
      label: 'Arrival Earliest First', 
      icon: '↓',
      description: 'Reach early'
    },
  ];

  return (
    <aside className="w-full lg:w-80">
      <div className="sticky top-24 space-y-6">
        
        {/* Sort Section */}
        <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
          <h3 className="text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="text-lg">⚙️</span> Sort By
          </h3>
          <div className="space-y-2">
            {sortOptions.map((option) => {
              // base key (e.g., 'price')
              const baseKey = option.key.replace(/(Asc|Dsc)$/, '');
              const isActive = filters.sortBy.startsWith(baseKey);
              // arrow direction: Up for Dsc (only price uses Dsc), Down otherwise
              const arrow = filters.sortBy.endsWith('Dsc') ? '↑' : '↓';

              return (
                <button
                  key={option.key}
                  onClick={() => handleSort(option.key)}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all flex items-center justify-between border-2 ${
                    isActive
                      ? 'bg-primary bg-opacity-10 border-primary shadow-sm'
                      : 'bg-gray-50 border-transparent hover:bg-gray-100'
                  }`}
                >
                  <div className="flex-1">
                    <p className={`font-semibold text-sm ${
                      isActive
                        ? 'text-primary'
                        : 'text-gray-700'
                    }`}>
                      {option.label}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">{option.description}</p>
                  </div>
                  {isActive && (
                    <span className="text-primary font-bold text-lg ml-2">{arrow}</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Flight Count Section */}
        <div className="bg-gradient-to-r from-primary to-primary bg-opacity-10 rounded-xl p-5 border border-primary border-opacity-20">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">Flights Found</span>
            <span className="text-3xl font-bold text-primary">{filteredFlights.length}</span>
          </div>
          <p className="text-xs text-gray-600 mt-2">
            Showing {filteredFlights.length} of {totalFlights} available flights
          </p>
        </div>

        {/* Price Range Section */}
        <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
          <h3 className="text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="text-lg">💰</span> Price Range
          </h3>
          
          <div className="space-y-5">
            {/* Min Price */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-semibold text-gray-700">Minimum</label>
                <span className="text-sm font-bold text-primary">{formatPrice(localPriceRange.min)}</span>
              </div>
              <input
                type="range"
                min={minMaxPrice.min}
                max={minMaxPrice.max}
                value={localPriceRange.min}
                onChange={(e) => handlePriceChange(e, 'min')}
                onMouseUp={handlePriceSliderEnd}
                onTouchEnd={handlePriceSliderEnd}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
                style={{
                  background: `linear-gradient(to right, #00b8a9 0%, #00b8a9 ${((localPriceRange.min - minMaxPrice.min) / (minMaxPrice.max - minMaxPrice.min)) * 100}%, #e5e7eb ${((localPriceRange.min - minMaxPrice.min) / (minMaxPrice.max - minMaxPrice.min)) * 100}%, #e5e7eb 100%)`
                }}
              />
            </div>

            {/* Max Price */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-semibold text-gray-700">Maximum</label>
                <span className="text-sm font-bold text-primary">{formatPrice(localPriceRange.max)}</span>
              </div>
              <input
                type="range"
                min={minMaxPrice.min}
                max={minMaxPrice.max}
                value={localPriceRange.max}
                onChange={(e) => handlePriceChange(e, 'max')}
                onMouseUp={handlePriceSliderEnd}
                onTouchEnd={handlePriceSliderEnd}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
                style={{
                  background: `linear-gradient(to right, #00b8a9 0%, #00b8a9 ${((localPriceRange.max - minMaxPrice.min) / (minMaxPrice.max - minMaxPrice.min)) * 100}%, #e5e7eb ${((localPriceRange.max - minMaxPrice.min) / (minMaxPrice.max - minMaxPrice.min)) * 100}%, #e5e7eb 100%)`
                }}
              />
            </div>

            {/* Price Display Box */}
            <div className="bg-primary bg-opacity-5 p-4 rounded-lg border border-primary border-opacity-20">
              <p className="text-sm text-gray-700">
                <span className="font-bold text-primary">{formatPrice(localPriceRange.min)}</span>
                <span className="text-gray-400 mx-2">—</span>
                <span className="font-bold text-primary">{formatPrice(localPriceRange.max)}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Clear Filters Button */}
        <button
          onClick={handleClearFilters}
          className="w-full px-4 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg hover:from-red-600 hover:to-red-700 transition-all font-semibold shadow-sm hover:shadow-md"
        >
          Clear All Filters
        </button>
      </div>
    </aside>
  );
};

export default Filters;
