
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function Booking() {
    const location = useLocation();
    const navigate = useNavigate();

    const item = location.state || {};

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [date, setDate] = useState('');
    const [travellers, setTravellers] = useState('1');

    const handleBooking = (e) => {
        e.preventDefault();

        alert('Booking submitted successfully!');

        navigate('/mybookings');
    };

    return (
        <div className="auth-page">
            <div className="auth-card">
                <h2>Complete Your Booking</h2>

                <h3>{item.title || 'Travel Booking'}</h3>
                <p>{item.details || 'Enter your travel details below.'}</p>
                <h3>₹{item.price || 'Price not available'}</h3>

                <form onSubmit={handleBooking}>
                    <input
                        type="text"
                        placeholder="Full Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />

                    <input
                        type="email"
                        placeholder="Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <label>Travel Date</label>
                    <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        required
                    />

                    <label>Number of Travellers</label>
                    <select
                        value={travellers}
                        onChange={(e) => setTravellers(e.target.value)}
                    >
                        <option value="1">1 Traveller</option>
                        <option value="2">2 Travellers</option>
                        <option value="3">3 Travellers</option>
                        <option value="4">4 Travellers</option>
                        <option value="5">5 Travellers</option>
                    </select>

                    <button type="submit">Confirm Booking</button>
                </form>
            </div>
        </div>
    );
}

export default Booking;
