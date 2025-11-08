import React from "react";


function WeatherCard({ weather }) {
  const { name, sys, main, weather: weatherInfo, wind } = weather;

  return (
    <div className="weather-card">
      <h2>
        {name}, {sys.country}
      </h2>
      <h3>{Math.round(main.temp)}°C</h3>
      <p>{weatherInfo[0].main}</p>
      <img
        src={`http://openweathermap.org/img/wn/${weatherInfo[0].icon}@2x.png`}
        alt="weather icon"
      />
      <div className="details">
        <p>💧 Humidity: {main.humidity}%</p>
        <p>🌬 Wind: {wind.speed} m/s</p>
      </div>
    </div>
  );
}

export default WeatherCard;
