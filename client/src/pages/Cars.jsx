import React, { useState, useEffect } from 'react';
import Title from '../components/Title';
import { assets, cityList } from '../assets/assets';
import CarCards from '../components/CarCards';
import { carAPI } from '../services/api';
import { useSearchParams } from 'react-router-dom';

const Cars = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    location: '',
    category: '',
    brand: '',
    minPrice: '',
    maxPrice: '',
    fuelType: '',
    transmission: '',
    seatingCapacity: ''
  });
  const [showFilters, setShowFilters] = useState(false);

  // Initialize filters from URL parameters
  useEffect(() => {
    const location = searchParams.get('location') || '';
    const pickupDate = searchParams.get('pickupDate') || '';
    const returnDate = searchParams.get('returnDate') || '';
    
    console.log('URL parameters:', { location, pickupDate, returnDate });
    
    setFilters(prev => ({
      ...prev,
      location
    }));
    
    // Store dates in localStorage for booking process
    if (pickupDate && returnDate) {
      localStorage.setItem('searchDates', JSON.stringify({
        pickupDate,
        returnDate
      }));
    }
  }, [searchParams]);

  const fetchCars = async () => {
    try {
      setLoading(true);
      console.log('Fetching cars with filters:', filters);
      const response = await carAPI.getAllCars(filters);
      if (response.success) {
        setCars(response.cars || []);
        console.log('Cars fetched:', response.cars?.length || 0);
        console.log('Car locations:', response.cars?.map(car => car.location) || []);
      } else {
        console.error('Failed to fetch cars:', response.message);
      }
    } catch (error) {
      console.error('Error fetching cars:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCars();
  }, [filters]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      location: '',
      category: '',
      brand: '',
      minPrice: '',
      maxPrice: '',
      fuelType: '',
      transmission: '',
      seatingCapacity: ''
    });
    // Clear URL parameters
    setSearchParams({});
  };

  return (
    <div className="min-h-screen bg-[#f1f5f9] dark:bg-[#0f172a] px-4 py-10">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Page Title */}
        <div>
          <Title
            title="Available Cars"
            subtitle="Browse our selection of premium vehicles available for your next adventure."
          />

          {/* Search and Filter Bar */}
          <div className="mt-6 space-y-4">
            <div className="flex justify-center">
              <div className="flex items-center gap-2 bg-white dark:bg-gray-800 px-4 py-3 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 w-full max-w-2xl">
                <img
                  src={assets.search_icon}
                  alt="Search"
                  className="w-5 h-5 opacity-70"
                />
                <input
                  onChange={(e) => handleFilterChange('brand', e.target.value)}
                  value={filters.brand}
                  type="text"
                  placeholder="Search by make, model, or features"
                  className="flex-1 bg-transparent outline-none px-2 text-sm placeholder-gray-400 dark:text-white"
                />
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center gap-2 px-3 py-1 bg-blue-600 text-white rounded-lg text-sm"
                >
                  <img
                    src={assets.filter_icon}
                    alt="Filter"
                    className="w-4 h-4"
                  />
                  Filters
                </button>
              </div>
            </div>

            {/* Advanced Filters */}
            {showFilters && (
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Location
                    </label>
                    <select
                      value={filters.location}
                      onChange={(e) => handleFilterChange('location', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm"
                    >
                      <option value="">All Locations</option>
                      {cityList.map((city) => (
                        <option key={city} value={city}>
                          {city}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Category
                    </label>
                    <select
                      value={filters.category}
                      onChange={(e) => handleFilterChange('category', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm"
                    >
                      <option value="">All Categories</option>
                      <option value="Sedan">Sedan</option>
                      <option value="SUV">SUV</option>
                      <option value="Hatchback">Hatchback</option>
                      <option value="Luxury">Luxury</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Fuel Type
                    </label>
                    <select
                      value={filters.fuelType}
                      onChange={(e) => handleFilterChange('fuelType', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm"
                    >
                      <option value="">All Fuel Types</option>
                      <option value="Petrol">Petrol</option>
                      <option value="Diesel">Diesel</option>
                      <option value="Electric">Electric</option>
                      <option value="Hybrid">Hybrid</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Price Range
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        value={filters.minPrice}
                        onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                        placeholder="Min"
                        className="w-1/2 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm"
                      />
                      <input
                        type="number"
                        value={filters.maxPrice}
                        onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                        placeholder="Max"
                        className="w-1/2 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm"
                      />
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 flex justify-end">
                  <button
                    onClick={clearFilters}
                    className="px-4 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white"
                  >
                    Clear Filters
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Car Count and Debug Info */}
        <div className="text-sm text-gray-600 dark:text-gray-400">
          {loading ? 'Loading...' : `Showing ${cars.length} Cars`}
          {!loading && cars.length > 0 && (
            <div className="mt-2 text-xs">
              <p>Available locations: {[...new Set(cars.map(car => car.location))].join(', ')}</p>
              <p>Current filter: {filters.location || 'None'}</p>
            </div>
          )}
        </div>

        {/* Car Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {cars.map((car) => (
              <div key={car._id}>
                <CarCards car={car} />
              </div>
            ))}
          </div>
        )}

        {!loading && cars.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 dark:text-gray-400">No cars found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cars;
