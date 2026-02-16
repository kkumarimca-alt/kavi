import React, { useState } from "react";
import "./App.css";

function App() {

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchWeather = async () => {

    if (!city) {
      setError("Please enter a city name");
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      // Step 1: Get latitude & longitude from city name
      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
      );

      const geoData = await geoResponse.json();

      if (!geoData.results) {
        throw new Error("City not found");
      }

      const { latitude, longitude, name } = geoData.results[0];

      // Step 2: Get weather using lat & lon
      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
      );

      const weatherData = await weatherResponse.json();

      setWeather({
        name: name,
        temp: weatherData.current_weather.temperature,
        windspeed: weatherData.current_weather.windspeed
      });

    } catch (err) {
      setError(err.message);
    }

    setLoading(false);
  };

  return (
    <div className="app">

      <h1>Weather Application </h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={fetchWeather}>Search</button>
      </div>

      {loading && <p className="loader">Loading...</p>}
      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="weather-card">
          <h2>{weather.name}</h2>
          <p>🌡 Temperature: {weather.temp} °C</p>
          <p>💨 Wind Speed: {weather.windspeed} km/h</p>
        </div>
      )}

    </div>
  );
}

export default App;