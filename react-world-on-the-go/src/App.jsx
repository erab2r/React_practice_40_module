import './App.css'
import Countries from './components/Countries/Countries'
import { Suspense } from 'react'   
  const countriesPromise =  fetch('https://restcountries.com/v3.1/all?fields=name')
  .then(res => res.json());

function App () {
  
  return (
    <Suspense fallback={<h2>Loading countries...</h2>}>
      <Countries countriesPromise={countriesPromise}></Countries>
    </Suspense>
  )
}

export default App