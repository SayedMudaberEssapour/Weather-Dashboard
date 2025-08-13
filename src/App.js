// src/App.js
// src/App.js
import '@fortawesome/fontawesome-free/css/all.min.css';

// src/App.js
import React, { useState } from 'react';
import Weather from './components/Weather';
import './App.css'; // Import your styles here

const App = () => {
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [unit, setUnit] = useState('metric'); // Default unit is metric

    const toggleUnit = () => {
        setUnit((prevUnit) => (prevUnit === 'metric' ? 'imperial' : 'metric'));
    };

    return (
        <div className="app">
            <button onClick={toggleUnit}>
                Switch to {unit === 'metric' ? 'Fahrenheit' : 'Celsius'}
            </button>
            {loading && <p>Loading...</p>}
            {error && <p className="error">{error}</p>}
            <Weather unit={unit} setError={setError} setLoading={setLoading} />
        </div>
    );
};

export default App;


