import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import "./App.css";

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);

  const apiKey = "ea03a30dbb9a1b6b0d7f6461640f862b";
  const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

  const fetchWeather = async (city) => {
    try {
      setLoading(true);
      const response = await fetch(`${apiUrl}${city}&appid=${apiKey}`);

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`API Error: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      setWeatherData(data);
    } catch (err) {
      console.error("Error fetching weather:", err);
      alert("❌ Failed to fetch weather. Check city name or try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <h1>🌤 Weather App</h1>
      <SearchBar onSearch={fetchWeather} />
      {loading && <p>Loading...</p>}
      {weatherData && !loading && <WeatherCard weather={weatherData} />}
    </div>
  );
}

export default App;

