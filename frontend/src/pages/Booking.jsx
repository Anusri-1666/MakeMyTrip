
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
    const [loading, setLoading] = useState(false);

    const handleBooking = async (e) => {
        e.preventDefault();

        setLoading(true);

        try {
            const bookingData = {
                customer_name: name,
                email: email,
                booking_date: date,
                travellers: Number(travellers),
                item_title: item.title || 'Travel Booking',
                item_details: item.details || '',
                price: Number(
                    String(item.price || '0').replace(/[^\d.]/g, '')
                )
            };

            const response = await fetch(
                'http://localhost:5000/api/bookings',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(bookingData)
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(
                    result.message || 'Booking could not be completed.'
                );
            }

            alert('Booking confirmed and saved successfully!');

            navigate('/mybookings');

        } catch (error) {
            console.error('Booking Error:', error);
            alert(error.message || 'Unable to connect to the server.');
        } finally {
            setLoading(false);
        }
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

                    <button type="submit" disabled={loading}>
                        {loading ? 'Booking...' : 'Confirm Booking'}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Booking;
