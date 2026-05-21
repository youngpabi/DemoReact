import React, { useState } from 'react';
import './Pricing.css';

const API_KEY = "ce9490996daea38c6727b97e224bc291";

function Pricing() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);

  const fetchWeather = async (e) => {
    e.preventDefault();
    if (!city) return;

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

    try {
      const response = await fetch(url);
      const data = await response.json();

      if (response.ok) {
        setWeather({
          city: data.name, 
          temperature: data.main.temp,
          description: data.weather[0].description,
          icon: data.weather[0].icon,
          feelsLike: data.main.feels_like,
          humidity: data.main.humidity,
          windSpeed: data.wind.speed,
        });
        setError(null);
      } else {
        setWeather(null);
        setError(data.message || 'City not found.');
      }
    } catch (err) {
      setWeather(null);
      setError('Error connecting to weather service.');
    }
  };

  return (
    <div className="weather-container">
      <div className="weather-card">
        <div className="weather-card-header">
          <h1>Weather Forecast</h1>

          <form onSubmit={fetchWeather} className="weather-form">
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Enter city name"
              required
              className="weather-input"
            />
            <button type="submit" className="weather-button">
              🔍 Search
            </button>
          </form>
        </div>

        <div className="weather-card-body">
          {error && <div className="weather-error">{error}</div>}

          {weather ? (
            <div className="weather-info">
              <h2>{weather.city}</h2>

              <div className="weather-icon-wrapper">
                <img
                  src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
                  alt="Weather icon"
                  className="weather-icon"
                />
              </div>

              <div className="weather-temperature">
                {Math.round(weather.temperature)}°C
              </div>
              <div className="weather-description">{weather.description}</div>

              <div className="weather-details-grid">
                <div className="weather-detail-box">
                  <div className="weather-label">Feels Like</div>
                  <div className="weather-value">{Math.round(weather.feelsLike)}°C</div>
                </div>
                <div className="weather-detail-box">
                  <div className="weather-label">Humidity</div>
                  <div className="weather-value">{weather.humidity}%</div>
                </div>
                <div className="weather-detail-box">
                  <div className="weather-label">Wind Speed</div>
                  <div className="weather-value">{weather.windSpeed} m/s</div>
                </div>
                <div className="weather-detail-box">
                  <div className="weather-label">Conditions</div>
                  <div className="weather-value">{weather.description}</div>
                </div>
              </div>
            </div>
          ) : (
            <div className="weather-placeholder">
              ☁️
              <p>Enter a city name to get the weather forecast</p>
            </div>
          )}
        </div>
      </div>

      <footer className="weather-footer">
        Powered by PabTECH
      </footer>
    </div>
  );
}

export default Pricing;
