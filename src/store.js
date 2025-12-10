// Redux store for flight data and filters
import { createStore, combineReducers } from 'redux';

// Initial state
const initialFlightState = {
  flights: [],
  filteredFlights: [],
  loading: true,
  filters: {
    priceRange: { min: 0, max: 50000 },
    sortBy: 'priceAsc', // 'priceAsc', 'priceDsc', 'durationAsc', 'departEarliestAsc', 'arrivalEarliestAsc'
    routeId: null,
    searchDate: '2025-12-09',
    passengers: 1,
  },
  minMaxPrice: { min: 0, max: 50000 },
};

// Flight reducer
const flightReducer = (state = initialFlightState, action) => {
  switch (action.type) {
    case 'SET_FLIGHTS':
      const minMaxPriceCalc = calculateMinMaxPrice(action.payload);
      // apply initial filters (full price range) and sorting
      const initialFiltered = applyFilters(action.payload, {
        priceRange: minMaxPriceCalc,
        sortBy: state.filters.sortBy,
      });
      return {
        ...state,
        flights: action.payload,
        minMaxPrice: minMaxPriceCalc,
        filters: {
          ...state.filters,
          priceRange: minMaxPriceCalc,
        },
        filteredFlights: initialFiltered,
        loading: false,
      };

    case 'SET_PRICE_RANGE':
      const filtered = applyFilters(state.flights, {
        priceRange: action.payload,
        sortBy: state.filters.sortBy,
      });
      return {
        ...state,
        filters: {
          ...state.filters,
          priceRange: action.payload,
        },
        filteredFlights: filtered,
      };

    case 'SET_SORT_BY':
      const sortedFlights = applySorting(
        filterByPrice(state.flights, state.filters.priceRange),
        action.payload
      );
      return {
        ...state,
        filters: {
          ...state.filters,
          sortBy: action.payload,
        },
        filteredFlights: sortedFlights,
      };

    case 'RESET_FILTERS':
      return {
        ...state,
        filters: {
          priceRange: state.minMaxPrice,
          sortBy: 'priceAsc',
          routeId: null,
          searchDate: '2025-12-09',
          passengers: 1,
        },
        filteredFlights: applySorting(state.flights, 'priceAsc'),
      };

    case 'SET_ROUTE':
      const flightsByRoute = state.flights.filter(f => f.route === action.payload);
      return {
        ...state,
        filters: {
          ...state.filters,
          routeId: action.payload,
        },
        filteredFlights: applySorting(
          filterByPrice(flightsByRoute, state.filters.priceRange),
          state.filters.sortBy
        ),
      };

    case 'SET_SEARCH_DATE':
      return {
        ...state,
        filters: {
          ...state.filters,
          searchDate: action.payload,
        },
      };

    case 'SET_PASSENGERS':
      return {
        ...state,
        filters: {
          ...state.filters,
          passengers: action.payload,
        },
      };

    default:
      return state;
  }
};

// Helper functions
const calculateMinMaxPrice = (flights) => {
  if (flights.length === 0) return { min: 0, max: 50000 };
  const prices = flights.map((f) => f.farepr);
  return {
    min: Math.min(...prices),
    max: Math.max(...prices),
  };
};

const filterByPrice = (flights, priceRange) => {
  return flights.filter(
    (f) => f.farepr >= priceRange.min && f.farepr <= priceRange.max
  );
};

const applySorting = (flights, sortBy) => {
  const sorted = [...flights];
  switch (sortBy) {
    case 'priceAsc':
      return sorted.sort((a, b) => a.farepr - b.farepr);
    case 'priceDsc':
      return sorted.sort((a, b) => b.farepr - a.farepr);
    case 'durationAsc':
      return sorted.sort((a, b) => a.ft - b.ft);
    case 'durationDsc':
      return sorted.sort((a, b) => b.ft - a.ft);
    case 'departEarliestAsc':
      return sorted.sort(
        (a, b) => new Date(a.dt).getTime() - new Date(b.dt).getTime()
      );
    case 'departLatestDsc':
      return sorted.sort(
        (a, b) => new Date(b.dt).getTime() - new Date(a.dt).getTime()
      );
    case 'arrivalEarliestAsc':
      return sorted.sort(
        (a, b) => new Date(a.at).getTime() - new Date(b.at).getTime()
      );
    case 'arrivalLatestDsc':
      return sorted.sort(
        (a, b) => new Date(b.at).getTime() - new Date(a.at).getTime()
      );
    default:
      return sorted;
  }
};

const applyFilters = (flights, filters) => {
  let result = filterByPrice(flights, filters.priceRange);
  result = applySorting(result, filters.sortBy);
  return result;
};

// Create store
const store = createStore(flightReducer);

// Action creators
export const setFlights = (flights) => ({ type: 'SET_FLIGHTS', payload: flights });
export const setPriceRange = (range) => ({ type: 'SET_PRICE_RANGE', payload: range });
export const setSortBy = (sortBy) => ({ type: 'SET_SORT_BY', payload: sortBy });
export const resetFilters = () => ({ type: 'RESET_FILTERS' });
export const setRoute = (routeId) => ({ type: 'SET_ROUTE', payload: routeId });
export const setSearchDate = (date) => ({ type: 'SET_SEARCH_DATE', payload: date });
export const setPassengers = (passengers) => ({ type: 'SET_PASSENGERS', payload: passengers });

export default store;
