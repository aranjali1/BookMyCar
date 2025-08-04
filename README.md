# BookMyCar - Car Rental Platform

A full-stack car rental marketplace built with React.js, Node.js, and MongoDB. This platform allows users to browse and book cars, while car owners can manage their vehicle listings and bookings.

## 🚀 Features

### User Features

- **User Authentication**: Secure sign-up and login with JWT tokens
- **Car Browsing**: Browse available cars with advanced filtering options
- **Car Details**: View detailed car information with images and specifications
- **Booking System**: Complete booking workflow with date selection and pickup location
- **Booking Management**: View and manage personal bookings with cancellation options
- **Responsive Design**: Mobile-friendly interface with modern UI

### Owner/Admin Features

- **Role Management**: Switch between user and owner roles
- **Car Management**: Add, edit, and manage vehicle listings
- **Image Upload**: Upload car images with ImageKit integration
- **Booking Management**: View and manage all bookings for owned vehicles
- **Dashboard Analytics**: Real-time statistics and revenue tracking
- **Booking Status Control**: Approve, reject, or update booking statuses

### Technical Features

- **JWT Authentication**: Secure token-based authentication
- **RESTful APIs**: Well-structured API endpoints
- **Database Design**: MongoDB with proper relationships and validation
- **Image Storage**: Cloud-based image storage with ImageKit
- **Real-time Updates**: Live booking status and availability updates
- **Error Handling**: Comprehensive error handling and validation

## 🛠️ Tech Stack

### Frontend

- **React.js** - UI framework
- **React Router** - Client-side routing
- **Tailwind CSS** - Styling framework
- **Vite** - Build tool and development server

### Backend

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **Multer** - File upload handling
- **ImageKit** - Image storage and optimization
- **bcrypt** - Password hashing

## 📁 Project Structure

```
BookMyCar/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/         # Page components
│   │   │   └── owner/     # Owner-specific pages
│   │   ├── services/      # API service functions
│   │   └── assets/        # Static assets and dummy data
│   ├── package.json
│   └── vite.config.js
├── server/                # Backend Node.js application
│   ├── configs/          # Configuration files
│   ├── controller/       # Route controllers
│   ├── middleware/       # Custom middleware
│   ├── models/          # Database models
│   ├── Routes/          # API routes
│   ├── app.js           # Main server file
│   └── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud)
- ImageKit account (for image storage)

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd BookMyCar
   ```

2. **Install backend dependencies**

   ```bash
   cd server
   npm install
   ```

3. **Install frontend dependencies**

   ```bash
   cd ../client
   npm install
   ```

4. **Environment Setup**

   Create a `.env` file in the server directory:

   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
   IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
   IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint
   ```

5. **Start the development servers**

   **Backend:**

   ```bash
   cd server
   npm start
   ```

   **Frontend:**

   ```bash
   cd client
   npm run dev
   ```

6. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000

## 📚 API Endpoints

### Authentication

- `POST /api/user/register` - User registration
- `POST /api/user/login` - User login
- `GET /api/user/data` - Get user data
- `POST /api/owner/change-role` - Change user to owner role

### Cars

- `GET /api/cars` - Get all available cars (with filters)
- `GET /api/cars/:id` - Get car by ID
- `GET /api/cars/owner/cars` - Get owner's cars
- `POST /api/owner/add-car` - Add new car (with image upload)
- `PUT /api/cars/availability/:carId` - Update car availability
- `DELETE /api/cars/:carId` - Delete car

### Bookings

- `POST /api/bookings/create` - Create new booking
- `GET /api/bookings/user` - Get user's bookings
- `GET /api/bookings/owner` - Get owner's bookings
- `PUT /api/bookings/status/:bookingId` - Update booking status
- `PUT /api/bookings/cancel/:bookingId` - Cancel booking
- `GET /api/bookings/stats` - Get booking statistics

### Dashboard

- `GET /api/owner/dashboard-stats` - Get owner dashboard statistics

## 🎯 Key Features Implementation

### Booking System

- Date validation and conflict checking
- Automatic price calculation based on rental duration
- Real-time availability updates
- Booking status management (pending, confirmed, cancelled, completed)

### Car Management

- Advanced filtering (location, category, price range, fuel type)
- Image upload with optimization
- Availability toggle
- Detailed car specifications

### User Experience

- Responsive design for all devices
- Loading states and error handling
- Form validation and user feedback
- Intuitive navigation and UI

## 🔧 Configuration

### ImageKit Setup

1. Create an ImageKit account
2. Get your public key, private key, and URL endpoint
3. Add them to your `.env` file

### MongoDB Setup

1. Create a MongoDB database (local or MongoDB Atlas)
2. Update the `MONGODB_URI` in your `.env` file

## 🚀 Deployment

### Backend Deployment

- Deploy to platforms like Heroku, Railway, or DigitalOcean
- Set environment variables
- Ensure MongoDB connection

### Frontend Deployment

- Build the project: `npm run build`
- Deploy to platforms like Vercel, Netlify, or GitHub Pages
- Update API base URL in `src/services/api.js`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions, please open an issue in the repository.

---

**BookMyCar** - Your trusted car rental platform! 🚗✨
