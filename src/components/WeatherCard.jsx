function WeatherCard({ weather }) {
  return (
    <div className="mt-8 bg-white bg-opacity-80 p-6 rounded-lg shadow-lg text-center">
      <h2 className="text-2xl font-bold mb-2">{weather.city}</h2>
      <p className="text-lg">🌡️ {weather.temperature}°C</p>
      <p className="text-md">💨 Wind: {weather.windspeed} km/h</p>
      <p className="text-md">🧭 Direction: {weather.winddirection}°</p>
    </div>
  );
}

export default WeatherCard;
