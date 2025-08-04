import { useState } from 'react'
import NavBar from './components/NavBar'
import {Route, Routes, useLocation } from 'react-router-dom';
import CarDetails from './pages/CarDetails';
import Cars from './pages/Cars';
import MyBookings from './pages/MyBookings';
import Home from './pages/Home';
import Footer from './components/Footer';
import Layout from './pages/owner/Layout';
import Dashboard from './pages/owner/Dashboard';
import AddCar from './pages/owner/AddCar';
import ManageCars from './pages/owner/ManageCars';
import ManageBook from './pages/owner/ManageBook';
import Login from './components/Login';
import { AuthProvider } from './context/AuthContext.jsx';

function App() {
  const [showLogin,setShowLogin]=useState(false);
  const isOwnerPath=useLocation().pathname.startsWith('/owner');

  return (
    <AuthProvider>
      {showLogin && <Login setShowLogin={setShowLogin}/>}
      {!isOwnerPath && <NavBar setShowLogin={setShowLogin}/>}

      <Routes>
        <Route path='/' element={<Home setShowLogin={setShowLogin}/>}/>
        <Route path='/car-details/:id' element={<CarDetails/>}/>
        <Route path='/cars' element={<Cars/>}/>
        <Route path='/my-bookings' element={<MyBookings/>}/>
        <Route path='/owner' element={<Layout/>}>
        <Route index element={<Dashboard/>}/>
        <Route path='add-car' element={<AddCar/>}/>
        <Route path='manage-cars' element={<ManageCars/>}/>
        <Route path='manage-bookings' element={<ManageBook/>}/>
        </Route>
      </Routes>

      {!isOwnerPath && <Footer/>  }
    </AuthProvider>
  )
}

export default App
