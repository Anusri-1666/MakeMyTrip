
import React from 'react';
import { useLocation } from 'react-router-dom';
import BookingCard from '../components/BookingCard';

function Flights() {
    const location = useLocation();

    const search = location.state || {};

    const flights = [
        {
            title: 'Chennai to Delhi',
            details: 'Non-stop | 2h 45m | Indigo',
            price: '4,999',
            image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05'
        },
        {
            title: 'Chennai to Mumbai',
            details: 'Non-stop | 2h 10m | Air India',
            price: '3,999',
            image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05'
        },
        {
            title: 'Bangalore to Goa',
            details: 'Non-stop | 1h 20m | Indigo',
            price: '2,999',
            image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05'
        },
        {
            title: 'Chennai to Hyderabad',
            details: 'Non-stop | 1h 15m | Air India',
            price: '3,499',
            image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05'
        },
        {
            title: 'Delhi to Kolkata',
            details: 'Non-stop | 2h 10m | Indigo',
            price: '4,299',
            image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05'
        },
        {
            title: 'Mumbai to Bangalore',
            details: 'Non-stop | 1h 40m | Akasa Air',
            price: '3,799',
            image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05'
        }
    ];

    const filteredFlights = search.from && search.to
        ? flights.filter((flight) => {
            const route = flight.title.split(' to ');

            return (
                route[0].toLowerCase() === search.from.toLowerCase() &&
                route[1].toLowerCase() === search.to.toLowerCase()
            );
        })
        : flights;

    return (
        <div className="listing-page">
            <h1>Book Your Flights</h1>
            <p>Find affordable flights for your next journey.</p>

            {search.from && search.to && (
                <p>
                    Search results: {search.from} to {search.to}
                    {' | '}Date: {search.date}
                    {' | '}Travellers: {search.travellers}
                </p>
            )}

            <div className="booking-list">
                {filteredFlights.length > 0 ? (
                    filteredFlights.map((flight, index) => (
                        <BookingCard
                            key={index}
                            title={flight.title}
                            details={flight.details}
                            price={flight.price}
                            image={flight.image}
                        />
                    ))
                ) : (
                    <p>
                        No flights found for {search.from} to {search.to}.
                        Please try another route.
                    </p>
                )}
            </div>
        </div>
    );
}

export default Flights;
