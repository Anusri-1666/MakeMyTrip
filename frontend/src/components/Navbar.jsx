
import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <nav className="navbar">
            <div className="logo">
                MakeMyTrip
            </div>

            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/flights">Flights</Link>
                <Link to="/hotels">Hotels</Link>
                <Link to="/holidays">Holidays</Link>
                <Link to="/mybookings">My Bookings</Link>
                <Link to="/login">Login</Link>
            </div>
        </nav>
    );
}

export default Navbar;
