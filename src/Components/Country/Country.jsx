import { useState } from 'react';
import './Country.css'
export default function Country({country,handleVisitedList}){
    const {name,capital,flags,area,population} = country;
    // console.log(country.country)

    const [visited,setVisited] = useState(false)

     const handleVisited = () =>{
        setVisited(!visited);
     }

// console.log(handleVisitedList)

    return(
        <div className={`countryCard ${visited && 'visited'}`}>
            <img src={flags.png} alt="  " />
            <p>Country Name :{name.common} </p>
            <h3>Capital :{capital} </h3>
            <p>Area : {area}</p>
            <p>Population : {population}</p>
            <button onClick={handleVisited}>{ visited ? "Visited" : "Not Visited"}</button><br />
            <button onClick={() =>handleVisitedList(country)}>Add To List</button>

        </div>
    )

}