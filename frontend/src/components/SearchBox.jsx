
import React from 'react';

function SearchBox() {
    return (
        <div className="search-box">
            <h2>Search Your Trip</h2>

            <div className="search-fields">
                <input type="text" placeholder="From" />
                <input type="text" placeholder="To" />
                <input type="date" />
                <select>
                    <option>1 Traveller</option>
                    <option>2 Travellers</option>
                    <option>3 Travellers</option>
                    <option>4 Travellers</option>
                </select>

                <button>Search</button>
            </div>
        </div>
    );
}

export default SearchBox;
