import React, { useState, useEffect } from "react";
import { fetchCurrentWeather, fetchWeatherByCoords } from "../services/apiServices";
import "./WeatherWidget.css";

const WEATHER_ICONS = {
  Clear: "☀️",
  Clouds: "☁️",
  Rain: "🌧️",
  Drizzle: "🌦️",
  Thunderstorm: "⛈️",
  Snow: "❄️",
  Mist: "🌫️",
  Haze: "🌫️",
  Fog: "🌫️",
};

const WeatherWidget = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [city, setCity] = useState("Hyderabad");
  const [inputCity, setInputCity] = useState("");
  const [searching, setSearching] = useState(false);

  const load = async (c) => {
    setLoading(true);
    setError(null);
    const { data, error: err } = await fetchCurrentWeather(c);
    if (err) {
      setError(err);
    } else {
      setWeather(data);
      setCity(data.name);
    }
    setLoading(false);
  };

  useEffect(() => {
    // Try geolocation first
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          setLoading(true);
          const { data, error: err } = await fetchWeatherByCoords(
            pos.coords.latitude,
            pos.coords.longitude
          );
          if (!err && data) {
            setWeather(data);
            setCity(data.name);
            setLoading(false);
          } else {
            load("Hyderabad");
          }
        },
        () => load("Hyderabad")
      );
    } else {
      load("Hyderabad");
    }
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (inputCity.trim()) {
      load(inputCity.trim());
      setInputCity("");
      setSearching(false);
    }
  };

  const icon = weather ? (WEATHER_ICONS[weather.weather[0].main] || "🌡️") : "🌡️";

  return (
    <div className="card ww">
      <div className="ww-top">
        <div>
          <p className="widget-label">Weather</p>
          <p className="ww-city">{loading ? "Locating..." : city}</p>
        </div>
        <button
          className="btn btn-ghost ww-search-btn"
          onClick={() => setSearching((s) => !s)}
          title="Search city"
        >
          🔍
        </button>
      </div>

      {searching && (
        <form onSubmit={handleSearch} className="ww-search-form">
          <input
            className="form-input"
            value={inputCity}
            onChange={(e) => setInputCity(e.target.value)}
            placeholder="Enter city name..."
            autoFocus
          />
          <button type="submit" className="btn btn-primary" style={{ padding: "10px 16px" }}>Go</button>
        </form>
      )}

      {loading ? (
        <div className="ww-loading">
          <div className="spinner" />
        </div>
      ) : error ? (
        <div className="ww-error">
          <p>⚠️ {error}</p>
          <p style={{ fontSize: "12px", marginTop: "6px", color: "var(--text-muted)" }}>
            Add your OpenWeatherMap API key in .env
          </p>
        </div>
      ) : (
        <>
          <div className="ww-main">
            <div className="ww-icon">{icon}</div>
            <div>
              <div className="ww-temp">{Math.round(weather.main.temp)}°C</div>
              <div className="ww-condition">{weather.weather[0].description}</div>
            </div>
          </div>
          <div className="ww-stats">
            {[
              { label: "Humidity", value: `${weather.main.humidity}%`, icon: "💧" },
              { label: "Wind", value: `${Math.round(weather.wind.speed)} m/s`, icon: "💨" },
              { label: "Pressure", value: `${weather.main.pressure} hPa`, icon: "🔵" },
              { label: "Feels like", value: `${Math.round(weather.main.feels_like)}°C`, icon: "🌡️" },
            ].map((s) => (
              <div className="ww-stat" key={s.label}>
                <span className="ww-stat-icon">{s.icon}</span>
                <div>
                  <p className="ww-stat-label">{s.label}</p>
                  <p className="ww-stat-value">{s.value}</p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default WeatherWidget;
