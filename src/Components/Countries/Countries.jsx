import { useEffect, useState } from "react";
import Country from "../Country/Country";
import './Countries.css'


export default function Countries() {
    const [countries,setCountries] = useState([]);

    useEffect(() => {fetch('https://studies.cs.helsinki.fi/restcountries/api/all')
        .then(res =>res.json())
        .then(data => setCountries(data))
    },[])

    const [visitedList ,setVisitedList]=useState([])

    const handleVisitedList = (country) =>{
        const newVisitedList = [...visitedList,country]
        setVisitedList(newVisitedList)
    
    }
    //  console.log(visitedList)

    return (
        <div>
            <h1>Countries : {countries.length}</h1>
            <h3>Visited Country List : {visitedList.length}</h3>
            <ol>
              {
                visitedList.map(country =>(<li key={country.cca3}>{country.name.common}</li>))
              }
            </ol>
           <div className="countryContainer">
             {
                countries.map(country =><Country country = {country} handleVisitedList = {handleVisitedList} key={country.cca3}></Country>)
            }
           </div>
        </div>
    )
}