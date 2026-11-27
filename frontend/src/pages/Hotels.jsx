
import React from 'react';
import BookingCard from '../components/BookingCard';

function Hotels() {
    return (
        <div className="listing-page">
            <h1>Find Your Perfect Stay</h1>
            <p>Discover comfortable hotels at affordable prices.</p>

            <div className="booking-list">

                <BookingCard
                    title="Taj Hotel - Chennai"
                    details="5 Star Hotel | Swimming Pool | Free Wi-Fi"
                    price="5,999 / night"
                    image="https://images.unsplash.com/photo-1566073771259-6a8506099945"
                />

                <BookingCard
                    title="The Leela Palace - Bangalore"
                    details="Luxury Hotel | Restaurant | Free Wi-Fi"
                    price="8,999 / night"
                    image="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb"
                />

                <BookingCard
                    title="Beach Resort - Goa"
                    details="Sea View | Swimming Pool | Free Breakfast"
                    price="6,499 / night"
                    image="https://images.unsplash.com/photo-1571896349842-33c89424de2d"
                />

                <BookingCard
                    title="Mountain View Resort - Manali"
                    details="Mountain View | Restaurant | Free Wi-Fi"
                    price="4,999 / night"
                    image="https://images.unsplash.com/photo-1518732714860-b62714ce0c59"
                />

                <BookingCard
                    title="Luxury Stay - Jaipur"
                    details="Heritage Hotel | Swimming Pool | Restaurant"
                    price="5,499 / night"
                    image="https://images.unsplash.com/photo-1582719508461-905c673771fd"
                />

                <BookingCard
                    title="Backwater Resort - Kerala"
                    details="Nature View | Spa | Complimentary Breakfast"
                    price="7,499 / night"
                    image="https://images.unsplash.com/photo-1571896349842-33c89424de2d"
                />

            </div>
        </div>
    );
}

export default Hotels;
