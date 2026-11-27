
import React from 'react';

function MyBookings() {
    return (
        <div className="listing-page">
            <h1>My Bookings</h1>
            <p>Manage and view your travel bookings here.</p>

            <div className="empty-bookings">
                <h2>No Bookings Yet!</h2>
                <p>Your confirmed bookings will appear here.</p>
            </div>
        </div>
    );
}

export default MyBookings;
