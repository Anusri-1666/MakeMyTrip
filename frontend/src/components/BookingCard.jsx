
import React from 'react';
import { useNavigate } from 'react-router-dom';

function BookingCard({ title, details, price, image }) {
    const navigate = useNavigate();

    const handleBooking = () => {
        navigate('/booking', {
            state: {
                title: title,
                details: details,
                price: price
            }
        });
    };

    return (
        <div className="booking-card">
            <img src={image} alt={title} />

            <div className="booking-info">
                <h3>{title}</h3>
                <p>{details}</p>
                <h3>₹{price}</h3>

                <button onClick={handleBooking}>
                    Book Now
                </button>
            </div>
        </div>
    );
}

export default BookingCard;
