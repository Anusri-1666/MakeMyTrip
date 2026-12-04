
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function SearchBox() {
    const navigate = useNavigate();

    const [category, setCategory] = useState('flights');
    const [from, setFrom] = useState('');
    const [to, setTo] = useState('');
    const [date, setDate] = useState('');
    const [travellers, setTravellers] = useState('1');

    const handleSearch = (e) => {
        e.preventDefault();

        if (category === 'flights' &&
            from.trim().toLowerCase() === to.trim().toLowerCase()) {
            alert('From and To locations cannot be the same.');
            return;
        }

        navigate(
    category === 'flights'
        ? '/flights'
        : category === 'hotels'
            ? '/hotels'
            : '/holidays',
    {
            state: {
                from: from.trim(),
                to: to.trim(),
                date,
                travellers
            }
        });
    };

    return (
        <div className="search-box">
            <h2>Search Your Trip</h2>

            <form className="search-fields" onSubmit={handleSearch}>
                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    <option value="flights">Flights</option>
                    <option value="hotels">Hotels</option>
                    <option value="holidays">Holiday Packages</option>
                </select>

                {category === 'flights' && (
                    <input
                        type="text"
                        placeholder="From"
                        value={from}
                        onChange={(e) => setFrom(e.target.value)}
                        required
                    />
                )}

                <input
                    type="text"
                    placeholder="Destination"
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                    required
                />

                <input
                    type="date"
                    value={date}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setDate(e.target.value)}
                    required
                />

                <select
                    value={travellers}
                    onChange={(e) => setTravellers(e.target.value)}
                >
                    <option value="1">1 Traveller</option>
                    <option value="2">2 Travellers</option>
                    <option value="3">3 Travellers</option>
                    <option value="4">4 Travellers</option>
                </select>

                <button type="submit">Search</button>
            </form>
        </div>
    );
}

export default SearchBox;
