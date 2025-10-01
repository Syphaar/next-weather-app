// import React from 'react'
import './Weather.css'
import search_icon from "../assets/search_icon.png"
import clear from "../assets/clear.png"
import cloud from "../assets/cloud.png"
import humidity from "../assets/humidity.png"
import wind from "../assets/wind.png"
import drizzle from "../assets/drizzle.png"
import rain from "../assets/rain.png"
import snow from "../assets/snow.png"
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

const Weather = () => {

  const inputRef = useRef()
  const [weatherData, setWeatherData] = useState(false);

  // ICON MAPPING
  const allIcons = useMemo(() => ({
    "01d": clear,
    "01n": clear,
    "02d": cloud,
    "02n": cloud,
    "03d": cloud,
    "03n": cloud,
    "04d": drizzle,
    "04n": drizzle,
    "09d": rain,
    "09n": rain,
    "10d": rain,
    "10n": rain,
    "13d": snow,
    "13n": snow,
  }), []);

  // SEARCH FUNCTION (FETCHES WEATHER DATA FOR A CITY)
  const search = useCallback(async (city) => {
    if(city === "") {
      alert ("Enter City Name");
      return;
    }
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;

      const response = await fetch(url);
      const data = await response.json();
      if(!response.ok) {
        alert(data.message);
        return;
      }

      console.log(data);
      const icon = allIcons[data.weather[0].icon] || clear;

      setWeatherData({
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        temperature: Math.floor(data.main.temp),
        location: data.name,
        icon: icon
      })

    } catch (error) {
      setWeatherData(false);
      console.error("Error in fetching weather data", error);
      
    }
  }, [allIcons]);

  // INITIAL RENDER (LOAD DEFAULT CITY FIRST)
  useEffect(() => {
    search("New York")
  }, [search])

  return (
    <div className='weather'>
      <div className="search-bar">
        <input ref={inputRef} type="text" placeholder='Search' />
        <img src={search_icon} alt="" onClick={() => search(inputRef.current.value)} />
      </div>

      {weatherData?
        <>
           <img src={weatherData.icon} alt="" className='weather-icon' />
          <p className='temperature'>{weatherData.temperature}&deg;c</p>
          <p className='location'>{weatherData.location}</p>
          <div className="weather-data">
            <div className="col">
              <img src={humidity} alt="" />
              <div>
                <p>{weatherData.humidity} %</p>
                <span>Humidity</span>
              </div>
            </div>
            <div className="col">
              <img src={wind} alt="" />
              <div>
                <p>{weatherData.windSpeed} km/h</p>
                <span>Wind Speed</span>
              </div>
            </div>

            {/* <p>
              My name is Sifon Emmanuel and I'm a web developer(system emoji) that 
              loves turning the ideas of businesses and startups into clean, fast, 
              responsive and functional websites. My stack are HTML, CSS, JS, tailwind, 
              react, typescript and next.js. If you need a dev or website, my DM is 
              open.
            </p> */}
          </div>
        </>:<></>}
    </div> 
  )
}

export default Weather;