import axios from 'axios';
import React, { useEffect, useState } from 'react';
import './Weather.css'; // Ensure you have this CSS file for styling

const Weather = ({ unit, setError, setLoading }) => {
    const [weatherData, setWeatherData] = useState(null);
    const [city, setCity] = useState('London'); // Default city
    const [inputCity, setInputCity] = useState(''); // For user input
    const [backgroundClass, setBackgroundClass] = useState('default-bg');

    const fetchWeatherData = async () => {
        setLoading(true);
        try {
            const response = await axios.get(
                `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.REACT_APP_WEATHER_API_KEY}&units=${unit}`
            );
            setWeatherData(response.data);
            setError(''); // Clear any previous error messages
            
            // Update background based on weather
            const weatherMain = response.data.weather[0].main; // Get the main weather condition
            updateBackground(weatherMain); // Update background based on weather
            
        } catch (error) {
            setError('City not found or an error occurred.');
            setWeatherData(null); // Clear weather data on error
        } finally {
            setLoading(false); // Reset loading state
        }
    };

    const updateBackground = (weatherMain) => {
        // Map the weather condition to a background class
        switch (weatherMain.toLowerCase()) {
            case 'clear':
                setBackgroundClass('clear-sky-bg');
                break;
            case 'clouds':
                setBackgroundClass('cloudy-bg');
                break;
            case 'rain':
                setBackgroundClass('rainy-bg');
                break;
            case 'thunderstorm':
                setBackgroundClass('thunderstorm-bg');
                break;
            case 'snow':
                setBackgroundClass('snow-bg');
                break;
            case 'mist':
            case 'haze':
            case 'fog':
                setBackgroundClass('foggy-bg');
                break;
            default:
                setBackgroundClass('default-bg');
        }
    };

    useEffect(() => {
        fetchWeatherData(); // Fetch weather data on component mount or when city/unit changes
    }, [city, unit]);

    const handleCityChange = (e) => {
        setInputCity(e.target.value); // Update city input
    };

    const handleCitySubmit = (e) => {
        e.preventDefault();
        setCity(inputCity); // Update the city state with user input
        setInputCity(''); // Clear input field
    };

    if (!weatherData) return null; // Return nothing if no data

    // Convert sunrise and sunset from UNIX timestamp to local time
    const formatTime = (timestamp) => {
        const date = new Date(timestamp * 1000);
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div className={`weather-display ${backgroundClass}`}>
            <h2>Weather Dashboard</h2>
            <form onSubmit={handleCitySubmit} className="city-form">
                <input
                    type="text"
                    value={inputCity}
                    onChange={handleCityChange}
                    placeholder="Enter city"
                    aria-label="City input"
                />
                <button type="submit">Get Weather</button>
            </form>
            <h3>{weatherData.name}</h3>
            <p>Temperature: {weatherData.main.temp}°{unit === 'metric' ? 'C' : 'F'}</p>
            <p>Weather: {weatherData.weather[0].description}
                <i className={getWeatherIcon(weatherData.weather[0].description)} aria-hidden="true"></i>
            </p>
            {/* Additional Weather Metrics */}
            <p>Humidity: {weatherData.main.humidity}%</p>
            <p>Wind Speed: {weatherData.wind.speed} {unit === 'metric' ? 'm/s' : 'mph'}</p>
            <p>Pressure: {weatherData.main.pressure} hPa</p>
            <p>Sunrise: {formatTime(weatherData.sys.sunrise)}</p>
            <p>Sunset: {formatTime(weatherData.sys.sunset)}</p>
        </div>
    );
};

// Function to get the weather icon class
const getWeatherIcon = (description) => {
    switch (description.toLowerCase()) {
        case 'clear sky':
            return 'fas fa-sun';
        case 'few clouds':
            return 'fas fa-cloud-sun';
        case 'scattered clouds':
            return 'fas fa-cloud';
        case 'broken clouds':
        case 'overcast clouds':
            return 'fas fa-cloud-showers-heavy';
        case 'shower rain':
            return 'fas fa-shower';
        case 'rain':
            return 'fas fa-umbrella';
        case 'thunderstorm':
            return 'fas fa-bolt';
        case 'snow':
            return 'fas fa-snowflake';
        case 'mist':
        case 'fog':
            return 'fas fa-smog';
        default:
            return 'fas fa-cloud';
    }
};

export default Weather;


