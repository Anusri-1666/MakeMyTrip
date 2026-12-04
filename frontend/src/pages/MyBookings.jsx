
import React, { useEffect, useState } from 'react';

function MyBookings() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const response = await fetch(
                    'http://localhost:5000/api/bookings'
                );

                const result = await response.json();

                if (!response.ok || !result.success) {
                    throw new Error(
                        result.message || 'Unable to fetch bookings.'
                    );
                }

                setBookings(result.data);

            } catch (error) {
                console.error('Booking Fetch Error:', error);
                setError('Unable to load bookings. Please try again.');
            } finally {
                setLoading(false);
            }
        };

        fetchBookings();
    }, []);

    return (
        <div className="listing-page">
            <h1>My Bookings</h1>
            <p>Manage and view your travel bookings here.</p>

            {loading && <p>Loading your bookings...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && bookings.length === 0 && (
                <div className="empty-bookings">
                    <h2>No Bookings Yet!</h2>
                    <p>Your confirmed bookings will appear here.</p>
                </div>
            )}

            {!loading && !error && bookings.length > 0 && (
                <div className="booking-list">
                    {bookings.map((booking) => (
                        <div className="booking-card" key={booking.id}>
                            <h2>{booking.item_title}</h2>

                            <p>
                                <strong>Customer:</strong> {booking.customer_name}
                            </p>

                            <p>
                                <strong>Email:</strong> {booking.email}
                            </p>

                            <p>
                                <strong>Travel Date:</strong> {booking.booking_date}
                            </p>

                            <p>
                                <strong>Travellers:</strong> {booking.travellers}
                            </p>

                            <p>
                                <strong>Details:</strong> {booking.item_details}
                            </p>

                            <p>
                                <strong>Price:</strong> ₹{booking.price}
                            </p>

                            <p>
                                <strong>Status:</strong> {booking.status}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default MyBookings;
