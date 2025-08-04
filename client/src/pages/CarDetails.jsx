import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { assets } from '../assets/assets';
import Loading from '../components/Loading';
import { carAPI, bookingAPI, formatPrice, calculateTotalDays } from '../services/api';

const CarDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate(); 
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingData, setBookingData] = useState({
    pickupDate: '',
    returnDate: '',
    pickupLocation: ''
  });

  useEffect(() => {
    fetchCarDetails();
  }, [id]);

  const fetchCarDetails = async () => {
    try {
      setLoading(true);
      const response = await carAPI.getCarById(id);
      setCar(response.car);
    } catch (error) {
      console.error('Error fetching car details:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!bookingData.pickupDate || !bookingData.returnDate || !bookingData.pickupLocation) {
      alert('Please fill in all fields');
      return;
    }

    try {
      setBookingLoading(true);
      const response = await bookingAPI.createBooking({
        carId: id,
        ...bookingData
      });
      
      alert('Booking created successfully!');
      navigate('/my-bookings');
    } catch (error) {
      alert(error.message || 'Failed to create booking');
    } finally {
      setBookingLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setBookingData({
      ...bookingData,
      [e.target.name]: e.target.value
    });
  };

  const totalDays = bookingData.pickupDate && bookingData.returnDate 
    ? calculateTotalDays(bookingData.pickupDate, bookingData.returnDate)
    : 0;

  const totalPrice = car ? totalDays * car.pricePerDay : 0;

  return !loading && car ? (
    <div className="min-h-screen bg-[#f1f5f9] dark:bg-[#0f172a] px-4 py-10">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="text-sm mb-6 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"
        >
          ← Back to all cars
        </button>

        {/* Main Card */}
        <div className="bg-white dark:bg-[#1e293b] text-gray-800 dark:text-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
          
          {/* Image */}
          <div className="w-full h-64 lg:h-full">
            <img
              src={car.image}
              alt={`${car.brand} ${car.model}`}
              className="w-full h-full object-cover object-center rounded-t-2xl lg:rounded-tr-none lg:rounded-l-2xl"
            />
          </div>

          {/* Details Section */}
          <div className="p-6 flex flex-col gap-6">
            <div>
              <h1 className="text-3xl font-bold mb-1">
                {car.brand} {car.model}
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {car.category} • {car.year}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              {[
                { icon: assets.users_icon, text: `${car.seating_capacity} Seats` },
                { icon: assets.fuel_icon, text: car.fuel_type },
                { icon: assets.car_icon, text: car.transmission },
                { icon: assets.location_icon, text: car.location },
              ].map(({ icon, text }) => (
                <div key={text} className="flex items-center gap-2">
                  <img src={icon} alt="" className="w-5 h-5" />
                  {text}
                </div>
              ))}
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-1">Description</h2>
              <p className="text-sm">{car.description}</p>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-1">Features</h2>
              <ul className="flex flex-wrap gap-2 text-sm">
                {["360 Camera", "Bluetooth", "GPS", "Heated Seats", "Rear View Mirror"].map((item) => (
                  <li key={item} className="flex items-center gap-2 px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded-full">
                    <img src={assets.check_icon} alt="✔" className="w-4 h-4" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <form onSubmit={handleSubmit}
            className="bg-gray-100 dark:bg-gray-800 p-4 rounded-xl shadow-inner mt-2 flex flex-col gap-4">
              <div className="flex justify-between items-center text-lg font-semibold">
                {formatPrice(car.pricePerDay)}
                <span className="text-sm text-gray-500">/ day</span>
              </div>

              {totalDays > 0 && (
                <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
                  <div className="flex justify-between text-sm">
                    <span>Total Days:</span>
                    <span className="font-semibold">{totalDays}</span>
                  </div>
                  <div className="flex justify-between text-sm mt-1">
                    <span>Total Price:</span>
                    <span className="font-semibold text-blue-600">{formatPrice(totalPrice)}</span>
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="pickupLocation" className="block text-sm mb-1">Pickup Location</label>
                <input
                  type="text"
                  id="pickupLocation"
                  name="pickupLocation"
                  value={bookingData.pickupLocation}
                  onChange={handleInputChange}
                  placeholder="Enter pickup location"
                  className="w-full px-3 py-2 border rounded-md"
                  required
                />
              </div>

              <div>
                <label htmlFor="pickupDate" className="block text-sm mb-1">Pickup Date</label>
                <input
                  type="date"
                  id="pickupDate"
                  name="pickupDate"
                  value={bookingData.pickupDate}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border rounded-md"
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>

              <div>
                <label htmlFor="returnDate" className="block text-sm mb-1">Return Date</label>
                <input
                  type="date"
                  id="returnDate"
                  name="returnDate"
                  value={bookingData.returnDate}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border rounded-md"
                  min={bookingData.pickupDate || new Date().toISOString().split('T')[0]}
                  required
                />
              </div>

              <button
                type="submit"
                disabled={bookingLoading}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-2 rounded-md transition"
              >
                {bookingLoading ? 'Creating Booking...' : 'Book Now'}
              </button>
              <p className="text-xs text-center text-gray-500">
                No credit card required to reserve
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  ) : (
    <Loading />
  );
};

export default CarDetails;
