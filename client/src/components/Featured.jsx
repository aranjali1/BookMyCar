import React, { useState, useEffect } from 'react'
import Title from './Title'
import CarCards from './CarCards'
import { useNavigate } from 'react-router-dom'
import { carAPI } from '../services/api.js'

const Featured = () => {
    const navigate = useNavigate();
    const [featuredCars, setFeaturedCars] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchFeaturedCars();
    }, []);

    const fetchFeaturedCars = async () => {
        try {
            setLoading(true);
            const response = await carAPI.getAllCars({ limit: 6, featured: true });
            if (response.success) {
                setFeaturedCars(response.cars || []);
            } else {
                // If no featured cars, get the latest 6 cars
                const allCarsResponse = await carAPI.getAllCars({ limit: 6 });
                if (allCarsResponse.success) {
                    setFeaturedCars(allCarsResponse.cars || []);
                } else {
                    setError('Failed to load featured cars');
                }
            }
        } catch (err) {
            console.error('Error fetching featured cars:', err);
            setError('Failed to load featured cars');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-gray-900 text-gray-100 py-16 px-4 sm:px-6 lg:px-8">

            {/* Section Title */}
            <div className="text-center mb-12">
                <Title
                    title="Featured Vehicles"
                    subtitle="Explore our selection of premium vehicles available for your next adventure."
                />
            </div>

            {/* Loading State */}
            {loading && (
                <div className="flex justify-center items-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
                </div>
            )}

            {/* Error State */}
            {error && !loading && (
                <div className="text-center py-12">
                    <p className="text-red-400 mb-4">{error}</p>
                    <button 
                        onClick={fetchFeaturedCars}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg"
                    >
                        Try Again
                    </button>
                </div>
            )}

            {/* Car Cards Grid */}
            {!loading && !error && featuredCars.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {featuredCars.map((car) => (
                        <div key={car._id} className="transition-transform hover:scale-105 duration-300">
                            <CarCards car={car} />
                        </div>
                    ))}
                </div>
            )}

            {/* No Cars State */}
            {!loading && !error && featuredCars.length === 0 && (
                <div className="text-center py-12">
                    <p className="text-gray-400 mb-4">No cars available at the moment.</p>
                    <button 
                        onClick={() => navigate('/cars')}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg"
                    >
                        Browse All Cars
                    </button>
                </div>
            )}

            {/* Explore All Button */}
            {!loading && !error && featuredCars.length > 0 && (
                <div className="flex justify-center mt-12">
                    <button 
                        onClick={() => {
                            navigate('/cars');
                            scrollTo(0, 0);
                        }}
                        className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-semibold px-7 py-3 rounded-xl shadow-lg transition-all duration-300"
                    >
                        Explore All Cars
                    </button>
                </div>
            )}

        </div>
    )
}

export default Featured
