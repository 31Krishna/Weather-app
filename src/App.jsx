import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import WeatherDisplay from "./components/WeatherDisplay";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

function ForecastDisplay({ forecast }) {
  if (!forecast) return null;

  const dailyForecast = forecast.list.filter((item) =>
    item.dt_txt.includes("12:00:00")
  );

  return (
    <div className="flex gap-4 mt-6 overflow-x-auto sm:justify-center sm:flex-wrap max-w-3xl mx-auto">
      {dailyForecast.map((day, idx) => (
        <div
          key={idx}
          className="bg-white text-gray-800 p-4 rounded-xl shadow-md min-w-[120px] text-center flex-shrink-0 sm:min-w-[140px]"
        >
          <p className="font-semibold text-sm sm:text-base">
            {new Date(day.dt_txt).toLocaleDateString("en-US", {
              weekday: "short",
            })}
          </p>
          <p className="text-lg sm:text-xl font-bold">
            {Math.round(day.main.temp)}°C
          </p>
          <p className="text-xs sm:text-sm">{day.weather[0].main}</p>
        </div>
      ))}
    </div>
  );
}

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [city, setCity] = useState("");
  const [lastCity, setLastCity] = useState("");

  const fetchWeather = async (cityName) => {
    try {
      if (!cityName) return;
      setLoading(true);
      setError("");
      setWeatherData(null);
      setForecast(null);

      if (city) {
        setLastCity(city);
        localStorage.setItem("lastCity", city);
      }

      setCity(cityName);

      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          cityName
        )}&units=metric&appid=${API_KEY}`
      );
      if (!res.ok) throw new Error("City not found");
      const data = await res.json();

      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(
          cityName
        )}&units=metric&appid=${API_KEY}`
      );
      if (!forecastRes.ok) throw new Error("Forecast not found");
      const forecastData = await forecastRes.json();

      setWeatherData(data);
      setForecast(forecastData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const lastCityFromStorage = localStorage.getItem("lastCity");
    if (lastCityFromStorage) {
      fetchWeather(lastCityFromStorage);
    } else {
      fetchWeather("London");
    }
  }, []);

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-start bg-gradient-to-b from-gray-600 to-gray-300 text-white 
      p-4 sm:p-6 md:p-12 lg:p-20 max-w-full"
    >
      <div className="w-full max-w-lg lg:max-w-2xl xl:max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-2 text-center">
          Weather App
        </h1>

        {city && (
          <p className="text-lg sm:text-xl md:text-2xl font-semibold text-center mb-4">
            🌍 Showing weather for: <span className="italic">{city}</span>
          </p>
        )}

        {lastCity && (
          <p className="mb-8 text-md sm:text-lg md:text-xl text-gray-200 text-center">
            📌 Last searched city: <span className="italic">{lastCity}</span>
          </p>
        )}

        <SearchBar city={city} setCity={setCity} onSearch={fetchWeather} />

        <WeatherDisplay
          weatherData={weatherData}
          loading={loading}
          error={error}
        />

        <ForecastDisplay forecast={forecast} />
      </div>
    </div>
  );
}

export default App;
