
import React from 'react';
import SearchBox from '../components/SearchBox';
import DestinationCard from '../components/DestinationCard';

function Home() {
    return (
        <div className="home-page">

            <section className="hero-section">
                <h1>Explore The World With MakeMyTrip</h1>
                <p>Discover amazing destinations and plan your next journey.</p>
            </section>

            <SearchBox />

            <section className="destinations">
                <h2>Popular Destinations</h2>

                <div className="destination-list">

                    <DestinationCard
                        name="Goa"
                        image="https://images.unsplash.com/photo-1512343879784-a960bf40e7f2"
                        price="5,999"
                    />

                    <DestinationCard
                        name="Manali"
                        image="https://images.unsplash.com/photo-1626621341517-bbf3d9990a23"
                        price="8,999"
                    />

                    <DestinationCard
                        name="Kerala"
                        image="https://images.unsplash.com/photo-1602216056096-3b40cc0c9944"
                        price="6,999"
                    />

                    <DestinationCard
                        name="Jaipur"
                        image="https://images.unsplash.com/photo-1599661046827-dacff0c0f09a"
                        price="7,499"
                    />

                    <DestinationCard
                        name="Ooty"
                        image="https://images.unsplash.com/photo-1593693397690-362cb9666fc2"
                        price="4,999"
                    />

                    <DestinationCard
                        name="Andaman"
                        image="https://images.unsplash.com/photo-1519046904884-53103b34b206"
                        price="12,999"
                    />

                </div>
            </section>

        </div>
    );
}

export default Home;
