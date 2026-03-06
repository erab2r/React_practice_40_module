import { use } from 'react';
import Country from '../Country';

const Countries = ({ countriesPromise }) => {
    const countries = use(countriesPromise);
    console.log(countries);

    return (
        <div>
            <h1>Traveling Countries</h1>
            <p>Total Countries: {countries.length}</p>
            {
                countries.map(country => <Country key={country.name.common} country={country}></Country>)
            }
        </div>
    );
};

export default Countries;