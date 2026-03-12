import { use, useState } from 'react';
import Country from '../Country';
import './countries.css';

const Countries = ({ countriesPromise }) => {
    const [traveledCountries, setTraveledCountries] = useState([]);
    const countries = use(countriesPromise);
    // console.log(countries);
    const handleTraveled = (countryName) => {
        console.log('Traveled button clicked for:', countryName);
    }

    return (
        <div>
            <h1>Total Countries: {countries.length}</h1>
            <h3>Traveled so far:</h3>
            <div className='countries'>
                {
                    countries.map(country => <Country 
                        key={country.name.common} 
                        handleTraveled={handleTraveled}
                        country={country}></Country>)
                }
            </div>
        </div>
    );
};

export default Countries;