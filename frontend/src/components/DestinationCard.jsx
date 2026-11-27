
import React from 'react';

function DestinationCard({ name, image, price }) {
    return (
        <div className="destination-card">
            <img src={image} alt={name} />
            <div className="destination-info">
                <h3>{name}</h3>
                <p>Starting from ₹{price}</p>
                <button>Explore Now</button>
            </div>
        </div>
    );
}

export default DestinationCard;
