import axios from "axios";
import { useState, useEffect } from "react";

const apiKey = "65941cb1d0f5a3771686fdd84e74362b";

function Home(){
    const[city, setCity]=useState("Kathmandu");
    const[weather, setWeather]=useState(null);
    const[unit, setUnit]=useState(localStorage.getItem('unit') || 'metric');

    useEffect(()=>{
        fetchWeather(city);}, [city,unit]
    );

    const fetchWeather=async(selectedCity)=>{
        try{
            const response=await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${selectedCity}&appid=${apiKey}&units=${unit}`);
            setWeather(response.data);
        }
        catch(err){
            console.error(err);
        }
    

    }
        const handleUnitChange=()=>{
        const newUnit=unit==='metric'?"imperial":"metric";
        setUnit(newUnit);
        localStorage.setItem('unit', newUnit);
    }
    return(
        <div>
            <h1>Weather Dashboard</h1>
            <select value={city} onChange={(e)=>setCity(e.target.value)} >
                <option>Kathmandu</option>
                <option>London</option>
                <option>New York</option>
                <option>Tokyo</option>
                </select>
            <div>
                <button onClick={handleUnitChange}>
                    Toggle Unit ({unit==='metric'?"Celsius":"Fahrenheit"})
                </button>
            </div>
            {
                weather && (
                    <div>
                        <h2>{weather.name}</h2>
                        <p>Temperature {weather.main.temp}{unit==='metric'?"°C":"°F"}</p>
                        <p>Humidity {weather.main.humidity}</p>
                        <p>Condition {weather.weather[0].description}</p>
                    </div>
                )
            }

        </div>
        )
}
export default Home;