import { useState } from 'react'
import './WeatherApp.css'

export const WeatherApp = () => {

    const [city, setCity] = useState('')
    const [weatherData, setWeatherData] = useState(null)

    const urlBase = 'https://api.openweathermap.org/data/2.5/weather'
    const API_KEY = import.meta.env.VITE_API_KEY
    const difKelvin = 273.15 //Para lograr la conversion de grados kelvin a grados celsius


    const fetchWeatherData = async () => {
        try {
            const response = await fetch(`${urlBase}?q=${city}&appid=${API_KEY}&lang=es`)
            const data = await response.json()
            setWeatherData(data)
        } catch (error) {
            console.error('Error fetching weather data:', error)
        }
    }

    const handleCityChange = (e) => {
        setCity(e.target.value)
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        fetchWeatherData()
    }


  return (
    <div className="container">
        <h1>Aplicacion de clima</h1>
        <form onSubmit={handleSubmit}>
            <input 
                type="text" 
                placeholder="Ingresar una ciudad"
                value={city}
                onChange={handleCityChange}
                />
            <button type="submit">Buscar</button>
        </form>

        {weatherData && (
            <div>
                <h2>{weatherData.name}, {weatherData.sys.country}</h2>
                <p>La temperatura es de {Math.round(weatherData.main.temp - difKelvin)}°C</p>
                <p>La condicion meteorologica es: {weatherData.weather[0].description}</p>
                <img 
                    src={`http://openweathermap.org/img/wn/${weatherData.weather[0].icon}.png`} 
                    alt={weatherData.weather[0].description} 
                />
            </div>
        )}
    </div>
  )
}
