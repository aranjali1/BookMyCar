import React, { useEffect, useState } from 'react';
import Title from '../../components/owner/Title';
import { assets } from '../../assets/assets';
import { dashboardAPI, formatPrice, formatDate } from '../../services/api';

const Dashboard = () => {
  const [data, setData] = useState({
    totalCars: 0,
    totalBookings: 0,
    pendingBookings: 0,
    completedBookings: 0,
    recentBookings: [],
    monthlyRevenue: 0,
  });
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await dashboardAPI.getOwnerDashboardStats();
      setData(response.stats);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const dashboardCards = [
    { title: 'Total Cars', value: data.totalCars, icon: assets.carIconColored },
    { title: 'Total Bookings', value: data.totalBookings, icon: assets.listIconColored },
    { title: 'Pending', value: data.pendingBookings, icon: assets.cautionIconColored },
    { title: 'Confirmed', value: data.completedBookings, icon: assets.listIconColored },
  ];

  return (
    <div className="w-full text-white bg-[#0f172a] min-h-screen p-4 md:p-6">
      <Title
        title="Admin Dashboard"
        subtitle="Monitor overall platform performance including total cars, bookings, revenue, and recent activities"
      />

      {/* Cards */}
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 my-6">
          {dashboardCards.map((card, index) => (
            <div key={index} className="bg-[#1e293b] p-5 rounded-2xl shadow flex items-center justify-between">
              <div>
                <h3 className="text-md font-medium text-gray-300">{card.title}</h3>
                <p className="text-2xl font-bold mt-2">{card.value}</p>
              </div>
              <img src={card.icon} alt={card.title} className="w-10 h-10" />
            </div>
          ))}
        </div>
      )}

              {/* Recent Bookings + Revenue */}
        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Recent Bookings */}
            <div className="bg-[#1e293b] p-5 rounded-2xl shadow">
              <h2 className="text-xl font-semibold mb-1">Recent Bookings</h2>
              <p className="text-sm text-gray-400 mb-4">Latest customer bookings</p>
              <div className="space-y-4">
                {data.recentBookings && data.recentBookings.length > 0 ? (
                  data.recentBookings.map((booking, index) => (
                    <div key={index} className="flex items-center justify-between border-b border-gray-700 pb-3">
                      <div className="flex items-center gap-4">
                        <img src={assets.listIconColored} alt="" className="w-6 h-6" />
                        <div>
                          <p className="font-medium">{booking.car.brand} {booking.car.model}</p>
                          <p className="text-gray-400 text-sm">{formatDate(booking.createdAt)}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{formatPrice(booking.price)}</p>
                        <p className="text-sm text-gray-400">{booking.status}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-400 text-center py-4">No recent bookings</p>
                )}
              </div>
            </div>

            {/* Revenue Summary */}
            <div className="bg-[#1e293b] p-5 rounded-2xl shadow flex flex-col justify-between">
              <div>
                <h2 className="text-xl font-semibold mb-1">Monthly Revenue</h2>
                <p className="text-sm text-gray-400 mb-6">Revenue for current month</p>
              </div>
              <p className="text-5xl font-bold text-green-400">{formatPrice(data.monthlyRevenue)}</p>
            </div>
          </div>
        )}
    </div>
  );
};

export default Dashboard;
