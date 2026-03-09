import { use } from 'react';
import Country from '../Country';
import './countries.css';

const Countries = ({ countriesPromise }) => {
    const countries = use(countriesPromise);
    console.log(countries);

    return (
        <div>
            <h1>Total Countries: {countries.length}</h1>
            <div className='countries'>
                {
                    countries.map(country => <Country key={country.name.common} country={country}></Country>)
                }
            </div>
        </div>
    );
};

export default Countries;