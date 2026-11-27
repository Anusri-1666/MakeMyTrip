
import React from 'react';
import BookingCard from '../components/BookingCard';

function Holidays() {
    return (
        <div className="listing-page">
            <h1>Explore Holiday Packages</h1>
            <p>Make your holidays memorable with our travel packages.</p>

            <div className="booking-list">

                <BookingCard
                    title="Goa Beach Holiday"
                    details="3 Days / 2 Nights | Hotel | Sightseeing"
                    price="9,999"
                    image="https://images.unsplash.com/photo-1512343879784-a960bf40e7f2"
                />

                <BookingCard
                    title="Manali Adventure Package"
                    details="5 Days / 4 Nights | Hotel | Mountain Tours"
                    price="14,999"
                    image="https://images.unsplash.com/photo-1626621341517-bbf3d9990a23"
                />

                <BookingCard
                    title="Kerala Nature Package"
                    details="4 Days / 3 Nights | Resort | Backwater Tour"
                    price="12,999"
                    image="https://images.unsplash.com/photo-1602216056096-3b40cc0c9944"
                />

                <BookingCard
                    title="Jaipur Heritage Holiday"
                    details="3 Days / 2 Nights | Heritage Hotels | Fort Tours"
                    price="10,999"
                    image="https://images.unsplash.com/photo-1599661046827-dacff0c0f09a"
                />

                <BookingCard
                    title="Andaman Island Escape"
                    details="5 Days / 4 Nights | Beach Resort | Island Tour"
                    price="19,999"
                    image="https://images.unsplash.com/photo-1519046904884-53103b34b206"
                />

                <BookingCard
                    title="Ooty Hill Station Holiday"
                    details="3 Days / 2 Nights | Resort | Tea Garden Tours"
                    price="8,999"
                    image="https://images.unsplash.com/photo-1593693397690-362cb9666fc2"
                />

            </div>
        </div>
    );
}

export default Holidays;
