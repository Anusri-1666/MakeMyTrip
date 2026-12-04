
import React from 'react';
import { useLocation } from 'react-router-dom';
import BookingCard from '../components/BookingCard';

function Holidays() {
    const location = useLocation();
    const search = location.state || {};

    const packages = [
        {
            title: 'Goa Beach Holiday',
            details: '3 Days / 2 Nights | Hotel | Sightseeing',
            price: '9,999',
            image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2'
        },
        {
            title: 'Manali Adventure Package',
            details: '5 Days / 4 Nights | Hotel | Mountain Tours',
            price: '14,999',
            image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23'
        },
        {
            title: 'Kerala Nature Package',
            details: '4 Days / 3 Nights | Resort | Backwater Tour',
            price: '12,999',
            image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944'
        },
        {
            title: 'Jaipur Heritage Holiday',
            details: '3 Days / 2 Nights | Heritage Hotels | Fort Tours',
            price: '10,999',
            image: 'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a'
        },
        {
            title: 'Andaman Island Escape',
            details: '5 Days / 4 Nights | Beach Resort | Island Tour',
            price: '19,999',
            image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206'
        },
        {
            title: 'Ooty Hill Station Holiday',
            details: '3 Days / 2 Nights | Resort | Tea Garden Tours',
            price: '8,999',
            image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2'
        }
    ];

    const filteredPackages = search.to
        ? packages.filter((item) =>
            item.title.toLowerCase().includes(search.to.toLowerCase())
        )
        : packages;

    return (
        <div className="listing-page">
            <h1>Explore Holiday Packages</h1>
            <p>Make your holidays memorable with our travel packages.</p>

            {search.to && (
                <p>Holiday packages for: {search.to}</p>
            )}

            <div className="booking-list">
                {filteredPackages.length > 0 ? (
                    filteredPackages.map((item, index) => (
                        <BookingCard
                            key={index}
                            title={item.title}
                            details={item.details}
                            price={item.price}
                            image={item.image}
                        />
                    ))
                ) : (
                    <p>No holiday packages found for {search.to}. Please try another destination.</p>
                )}
            </div>
        </div>
    );
}

export default Holidays;
