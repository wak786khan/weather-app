import React, { useState } from "react";
import "./css/Weather.css"
import { FaSearch } from "react-icons/fa";
import { HiHand } from "react-icons/hi";

const Weather = () => {
    const [city,setCity] = useState('');
    const [weather,setWeather] = useState ();
   const [error,setError]= useState('');



    const API_KEY = "0887eea21e15a9dcfb4508fa53b7cfad"
    //    const url = `https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_key}`
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

        
       function handLeOnChange(event) {
       setCity (event.target.value);
    //    console.log (event.target.value)
       }
            
       async function fetchData() {
        try {
         let response = await fetch(url);
         let output = await response.json();
         if (response.ok) {
            setWeather(output);
            console.log(output)
            setError('');
         } else {
            setError('No data found.Please enter a valid city name')
         }

        }
        catch (error){

        }
       }

    return (
        <>

        <div className="container">
         <h1 className="weather-app">Weather App</h1>
         
           <div className="city">
            <input 
            type="text" value={city} onChange={handLeOnChange} placeholder="Enter any city name" />
            
            <button onClick={() => fetchData()}>
             <FaSearch/>

            </button>

           </div>

           {error && <p className="error-message">{error}</p>
           }

          { weather && weather.weather && 
           <div className='content'> 

          <h2>
            {weather.name} ({weather.sys.country})
          </h2>
             <p>{weather.weather[0].description}</p>
            <div className= 'weather-image'>
           <img
               src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
               alt= "Weather Icon" width="100"
              height="100"></img>
               
              
            </div>
              <h3>{Math.round(weather.main.temp)}°C</h3>
             <div className="extra-info">
    <p>Feels Like: {Math.round(weather.main.feels_like)}°C</p>
    <p>Humidity: {weather.main.humidity}%</p>
    <p>Wind Speed: {weather.wind.speed} m/s</p>
  </div>
           </div>
            
          }

            </div>    
    
        </>
    )
}
export default Weather ;