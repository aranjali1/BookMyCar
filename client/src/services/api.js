const API_BASE_URL = 'http://localhost:5000/api';

// Helper function to get auth token
const getAuthToken = () => {
    return localStorage.getItem('token');
};

// Helper function for API calls
const apiCall = async (endpoint, options = {}) => {
    const token = getAuthToken();
    const config = {
        headers: {
            'Content-Type': 'application/json',
            ...(token && { Authorization: `Bearer ${token}` }),
            ...options.headers,
        },
        ...options,
    };

    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message || 'Something went wrong');
        }
        
        return data;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
};

// User Authentication APIs
export const authAPI = {
    register: (userData) => apiCall('/user/register', {
        method: 'POST',
        body: JSON.stringify(userData),
    }),
    
    login: (credentials) => apiCall('/user/login', {
        method: 'POST',
        body: JSON.stringify(credentials),
    }),
    
    getUserData: () => apiCall('/user/data'),
    
    changeToOwner: () => apiCall('/owner/change-role', {
        method: 'POST',
    }),
};

// Car APIs
export const carAPI = {
    getAllCars: (filters = {}) => {
        const params = new URLSearchParams(filters);
        return apiCall(`/cars?${params}`);
    },
    
    getCarById: (id) => apiCall(`/cars/${id}`),
    
    getOwnerCars: () => apiCall('/cars/owner/cars'),
    
    addCar: (carData, imageFile) => {
        const formData = new FormData();
        formData.append('carData', JSON.stringify(carData));
        formData.append('image', imageFile);
        
        return fetch(`${API_BASE_URL}/owner/add-car`, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${getAuthToken()}`,
            },
            body: formData,
        }).then(res => res.json());
    },
    
    updateCarAvailability: (carId, isAvailable) => apiCall(`/cars/availability/${carId}`, {
        method: 'PUT',
        body: JSON.stringify({ isAvailable }),
    }),
    
    deleteCar: (carId) => apiCall(`/cars/${carId}`, {
        method: 'DELETE',
    }),
    
    getCarStats: () => apiCall('/cars/owner/stats'),
};

// Booking APIs
export const bookingAPI = {
    createBooking: (bookingData) => apiCall('/bookings/create', {
        method: 'POST',
        body: JSON.stringify(bookingData),
    }),
    
    getUserBookings: () => apiCall('/bookings/user'),
    
    getOwnerBookings: () => apiCall('/bookings/owner'),
    
    updateBookingStatus: (bookingId, status) => apiCall(`/bookings/status/${bookingId}`, {
        method: 'PUT',
        body: JSON.stringify({ status }),
    }),
    
    cancelBooking: (bookingId) => apiCall(`/bookings/cancel/${bookingId}`, {
        method: 'PUT',
    }),
    
    getBookingStats: () => apiCall('/bookings/stats'),
};

// Dashboard APIs
export const dashboardAPI = {
    getOwnerDashboardStats: () => apiCall('/owner/dashboard-stats'),
};

// Utility functions
export const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
    }).format(price);
};

export const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });
};

export const calculateTotalDays = (pickupDate, returnDate) => {
    const start = new Date(pickupDate);
    const end = new Date(returnDate);
    return Math.ceil((end - start) / (1000 * 60 * 60 * 24));
};

export const getBookingStatusColor = (status) => {
    switch (status) {
        case 'pending':
            return 'text-yellow-600 bg-yellow-100';
        case 'confirmed':
            return 'text-green-600 bg-green-100';
        case 'cancelled':
            return 'text-red-600 bg-red-100';
        case 'completed':
            return 'text-blue-600 bg-blue-100';
        default:
            return 'text-gray-600 bg-gray-100';
    }
}; 