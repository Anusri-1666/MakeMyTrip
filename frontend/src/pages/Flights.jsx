
import React from 'react';
import BookingCard from '../components/BookingCard';

function Flights() {
    return (
        <div className="listing-page">
            <h1>Book Your Flights</h1>
            <p>Find affordable flights for your next journey.</p>

            <div className="booking-list">

                <BookingCard
                    title="Chennai to Delhi"
                    details="Non-stop | 2h 45m | Indigo"
                    price="4,999"
                    image="https://images.unsplash.com/photo-1436491865332-7a61a109cc05"
                />

                <BookingCard
                    title="Chennai to Mumbai"
                    details="Non-stop | 2h 10m | Air India"
                    price="3,999"
                    image="https://images.unsplash.com/photo-1436491865332-7a61a109cc05"
                />

                <BookingCard
                    title="Bangalore to Goa"
                    details="Non-stop | 1h 20m | Indigo"
                    price="2,999"
                    image="https://images.unsplash.com/photo-1436491865332-7a61a109cc05"
                />

                <BookingCard
                    title="Chennai to Hyderabad"
                    details="Non-stop | 1h 15m | Air India"
                    price="3,499"
                    image="https://images.unsplash.com/photo-1436491865332-7a61a109cc05"
                />

                <BookingCard
                    title="Delhi to Kolkata"
                    details="Non-stop | 2h 10m | Indigo"
                    price="4,299"
                    image="https://images.unsplash.com/photo-1436491865332-7a61a109cc05"
                />

                <BookingCard
                    title="Mumbai to Bangalore"
                    details="Non-stop | 1h 40m | Akasa Air"
                    price="3,799"
                    image="https://images.unsplash.com/photo-1436491865332-7a61a109cc05"
                />

            </div>
        </div>
    );
}

export default Flights;
