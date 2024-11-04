// src/components/Weather.js
// src/components/Weather.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Weather.css';

const Weather = () => {
    const [city, setCity] = useState('');
    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [unit, setUnit] = useState('metric'); // Default to Celsius
    const [retry, setRetry] = useState(false);
    const [defaultCity, setDefaultCity] = useState(''); // For user preference

    // Load user preferences from localStorage on mount
    useEffect(() => {
        const savedCity = localStorage.getItem('defaultCity');
        const savedUnit = localStorage.getItem('unit');

        if (savedCity) {
            setDefaultCity(savedCity);
            setCity(savedCity); // Set default city if available
        }
        if (savedUnit) {
            setUnit(savedUnit); // Set default unit if available
        }
    }, []);

    // Update localStorage when preferences change
    useEffect(() => {
        localStorage.setItem('defaultCity', defaultCity);
        localStorage.setItem('unit', unit);
    }, [defaultCity, unit]);

    const fetchWeather = async () => {
        const apiKey = process.env.REACT_APP_WEATHER_API_KEY;
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=${unit}&appid=${apiKey}`;

        setLoading(true);
        setError(''); // Reset error state before fetching

        try {
            const response = await axios.get(url);
            
            if (response.status === 200) {
                setWeatherData(response.data);
                setError(''); // Clear previous error if the request is successful
            }
        } catch (err) {
            if (err.response) {
                if (err.response.status === 404) {
                    setError('City not found. Please check the name and try again.');
                } else {
                    setError('An error occurred while fetching the weather data. Please try again later.');
                }
            } else if (err.request) {
                setError('Network error. Please check your internet connection and try again.');
            } else {
                setError('An unexpected error occurred. Please try again.');
            }
            setWeatherData(null); // Clear previous weather data
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        fetchWeather();
    };

    const handleRetry = () => {
        setRetry(!retry); // Toggle retry state to trigger the fetchWeather function
        fetchWeather();
    };

    const handleDefaultCityChange = (e) => {
        setDefaultCity(e.target.value); // Update default city preference
    };

    return (
        <div className="weather-container">
            <h1>Weather App</h1>
            <form onSubmit={handleSubmit}>
                <input 
                    type="text" 
                    value={city} 
                    onChange={(e) => setCity(e.target.value)} 
                    placeholder="Enter city" 
                    required 
                />
                <button type="submit">Get Weather</button>
                <div>
                    <label>
                        <input 
                            type="radio" 
                            value="metric" 
                            checked={unit === 'metric'} 
                            onChange={() => setUnit('metric')} 
                        />
                        °C
                    </label>
                    <label>
                        <input 
                            type="radio" 
                            value="imperial" 
                            checked={unit === 'imperial'} 
                            onChange={() => setUnit('imperial')} 
                        />
                        °F
                    </label>
                </div>
            </form>

            {/* User Preferences Section */}
            <div className="preferences">
                <h2>User Preferences</h2>
                <label>
                    Default City:
                    <input 
                        type="text" 
                        value={defaultCity} 
                        onChange={handleDefaultCityChange} 
                        placeholder="Set default city" 
                    />
                </label>
                <p>Saved default city: {defaultCity}</p>
            </div>

            {loading && <p>Loading...</p>}
            
            {error && (
                <div>
                    <p className="error" role="alert" aria-live="assertive">{error}</p>
                    <button onClick={handleRetry}>Try Again</button>
                </div>
            )}

            {weatherData && (
                <div>
                    <h2>{weatherData.name}</h2>
                    <p>Temperature: {weatherData.main.temp}°{unit === 'metric' ? 'C' : 'F'}</p>
                    <p>Weather: {weatherData.weather[0].description}</p>
                </div>
            )}
        </div>
    );
};

export default Weather;