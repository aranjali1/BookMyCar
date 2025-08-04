import React, { useEffect, useState } from 'react';
import { assets } from '../../assets/assets';
import Title from '../../components/Title';
import { carAPI } from '../../services/api.js';
import { formatPrice } from '../../services/api.js';

const ManageCars = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchCars = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await carAPI.getOwnerCars();
      if (response.success) {
        setCars(response.cars || []);
      } else {
        setError('Failed to load cars');
      }
    } catch (err) {
      console.error('Error fetching cars:', err);
      setError('Failed to load cars');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (carId, currentStatus) => {
    try {
      const response = await carAPI.updateCarAvailability(carId, !currentStatus);
      if (response.success) {
        // Update the car in the local state
        setCars(prevCars => 
          prevCars.map(car => 
            car._id === carId 
              ? { ...car, isAvailable: !currentStatus }
              : car
          )
        );
      } else {
        alert('Failed to update car status');
      }
    } catch (err) {
      console.error('Error updating car status:', err);
      alert('Failed to update car status');
    }
  };

  const handleDeleteCar = async (carId, carName) => {
    if (!window.confirm(`Are you sure you want to delete ${carName}?`)) {
      return;
    }

    try {
      const response = await carAPI.deleteCar(carId);
      if (response.success) {
        // Remove the car from the local state
        setCars(prevCars => prevCars.filter(car => car._id !== carId));
        alert('Car deleted successfully');
      } else {
        alert('Failed to delete car');
      }
    } catch (err) {
      console.error('Error deleting car:', err);
      alert('Failed to delete car');
    }
  };

  useEffect(() => {
    fetchCars();
  }, []);

  if (loading) {
    return (
      <div className="p-4 text-gray-200">
        <Title
          title="Manage Cars"
          subtitle="View all listed cars, update their details, or remove them from the booking platform."
        />
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 text-gray-200">
        <Title
          title="Manage Cars"
          subtitle="View all listed cars, update their details, or remove them from the booking platform."
        />
        <div className="text-center py-12">
          <p className="text-red-400 mb-4">{error}</p>
          <button 
            onClick={fetchCars}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 text-gray-200">
      <Title
        title="Manage Cars"
        subtitle="View all listed cars, update their details, or remove them from the booking platform."
      />

      {cars.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-400 mb-4">No cars found. Add your first car to get started!</p>
          <button 
            onClick={() => window.location.href = '/owner/add-car'}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg"
          >
            Add Your First Car
          </button>
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full bg-gray-900 rounded-xl overflow-hidden text-sm">
            <thead className="bg-gray-800 text-left uppercase text-gray-400">
              <tr>
                <th className="py-3 px-4">Car</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Price</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {cars.map((car) => (
                <tr
                  key={car._id}
                  className="border-t border-gray-700 hover:bg-gray-800 transition"
                >
                  <td className="py-4 px-4 flex items-center gap-4">
                    <img
                      src={car.image}
                      alt={`${car.brand} ${car.model}`}
                      className="w-16 h-16 object-cover rounded-lg border border-gray-700"
                    />
                    <div>
                      <p className="font-semibold">
                        {car.brand} {car.model}
                      </p>
                      <p className="text-sm text-gray-400">
                        {car.seating_capacity} Seater • {car.transmission}
                      </p>
                    </div>
                  </td>
                  <td className="py-4 px-4">{car.category}</td>
                  <td className="py-4 px-4">{formatPrice(car.pricePerDay)}/day</td>
                  <td className="py-4 px-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        car.isAvailable
                          ? 'bg-green-500 text-white'
                          : 'bg-red-500 text-white'
                      }`}
                    >
                      {car.isAvailable ? 'Available' : 'Unavailable'}
                    </span>
                  </td>
                  <td className="py-4 px-4 flex gap-3 items-center">
                    <button
                      onClick={() => handleToggleStatus(car._id, car.isAvailable)}
                      title={car.isAvailable ? "Make Unavailable" : "Make Available"}
                      className="p-2 rounded-lg hover:bg-gray-700 transition"
                    >
                      <img
                        src={
                          car.isAvailable
                            ? assets.eye_close_icon
                            : assets.eye_icon
                        }
                        alt="toggle"
                        className="w-6 h-6 object-contain"
                      />
                    </button>
                    <button
                      onClick={() => handleDeleteCar(car._id, `${car.brand} ${car.model}`)}
                      title="Delete"
                      className="p-2 rounded-lg hover:bg-red-400 transition"
                    >
                      <img
                        src={assets.delete_icon}
                        alt="delete"
                        className="w-6 h-6 object-contain"
                      />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManageCars;
