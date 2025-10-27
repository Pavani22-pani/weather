import './App.css';
import { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);

  const fetchWeather = async () => {
    try {
      const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`);
      const geoData = await geoRes.json();
      if (!geoData.results || geoData.results.length === 0) {
        alert("City not found");
        return;
      }

      const { latitude, longitude, name } = geoData.results[0];

      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=temperature_2m_max,weathercode&timezone=auto`
      );
      const weatherData = await weatherRes.json();

      setWeather({
        city: name,
        temp: weatherData.current_weather.temperature,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        date: new Date().toLocaleDateString('en-US', { weekday: 'long', day: 'numeric' }),
      });

      setForecast(weatherData.daily.temperature_2m_max.map((temp, i) => ({
        day: new Date(weatherData.daily.time[i]).toLocaleDateString('en-US', { weekday: 'short' }),
        temp: `${temp}°`,
        code: weatherData.daily.weathercode[i],
      })));
    } catch (err) {
      console.error(err);
      alert("Failed to fetch weather data");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-400 to-green-200 flex items-center justify-center p-6">
      <div className="bg-white bg-opacity-90 rounded-2xl p-8 shadow-xl w-full max-w-3xl text-black">

        {/* Header */}
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-2xl font-bold">🌤️ Weather Now</h1>
            <div className="flex gap-2 mt-2">
              <input
                type="text"
                placeholder="Enter city name"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="px-4 py-2 rounded-full bg-blue-100 text-gray-800 placeholder-gray-500 w-64 shadow-md"
              />
              <button onClick={fetchWeather} className="bg-white px-4 py-2 rounded-full shadow-md text-gray-700">
                Check
              </button>
            </div>
          </div>
          {weather && (
            <div className="text-right">
              <p className="text-lg font-semibold">{weather.city}</p>
              <p className="text-sm text-gray-700">{weather.time}</p>
            </div>
          )}
        </div>

        {/* Current Weather */}
        {weather && (
          <div className="flex flex-col items-center mb-6">
            <div className="text-6xl">🌤️</div>
            <p className="uppercase text-sm text-gray-600 mt-2">Weather</p>
            <p className="text-5xl font-bold mt-2 text-black">{weather.temp}°</p>
            <p className="text-base mt-1 text-gray-700">{weather.date}</p>
          </div>
        )}

        {/* Weekly Forecast */}
        {forecast.length > 0 && (
          <div className="grid grid-cols-5 gap-4 text-center text-gray-800 text-sm mb-6">
            {forecast.slice(1, 6).map(({ day, temp }, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="text-xl">🌦️</div>
                <div>{day}</div>
                <div className="font-semibold">{temp}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;