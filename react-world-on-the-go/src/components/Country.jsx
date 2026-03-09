import React, { useState } from 'react';
import './country.css';

const Country = ({ country }) => {
    const [visited, setVisited] = useState(false);
    const handleVisited = () => {
        setVisited(true);
    }
    return (
        <div className={`country ${visited && 'country-visited'}`}>
            <h3>Name: {country.name.common}</h3>
            {/* <img src={country.flags.png} alt={country.name.common} /> */}
            <p>Independent : {country.independent ? 'Yes' : 'No'}</p>
            <button onClick={handleVisited}>
                {visited ? 'Visited' : 'Not Visited'}
            </button>
        </div>
    );
};

export default Country;