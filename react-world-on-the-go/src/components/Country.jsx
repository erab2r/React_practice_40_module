import React, { useState } from 'react';
import './country.css';

const Country = ({ country, handleTraveled }) => {
    const [visited, setVisited] = useState(false);
    // console.log(handleTraveled);
    const handleVisited = () => {
        // if(visited == false){
        //     setVisited(true);
        // } else {            
        //     setVisited(false);
        // }
        setVisited(!visited);
        handleTraveled(country.name.common);
    }
    return (
        <div className={`country ${visited && 'country-visited'}`}>
            <h3>Name: {country.name.common}</h3>
            {/* <img src={country.flags.png} alt={country.name.common} /> */}
            <p>Independent : {country.independent ? 'Yes' : 'No'}</p>
            <button className={visited ? 'btn-visited' : 'btn-not-visited'} onClick={handleVisited}>
                {visited ? 'Visited' : 'Not Visited'}
            </button>
        </div>
    );
};

export default Country;