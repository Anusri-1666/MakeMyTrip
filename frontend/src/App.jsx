
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Flights from './pages/Flights';
import Hotels from './pages/Hotels';
import Holidays from './pages/Holidays';
import MyBookings from './pages/MyBookings';
import Booking from './pages/Booking';


function App() {
    return (
        <BrowserRouter>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/flights" element={<Flights />} />
                <Route path="/hotels" element={<Hotels />} />
                <Route path="/holidays" element={<Holidays />} />
                <Route path="/mybookings" element={<MyBookings />} />
                <Route path="/booking" element={<Booking />} />
            </Routes>

            <Footer />
        </BrowserRouter>
    );
}

export default App;
