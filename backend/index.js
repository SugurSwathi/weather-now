import { useState, useEffect } from "react";

function App() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [weatherData, setWeatherData] = useState(null);
  const [isCelsius, setIsCelsius] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchCities = async () => {
    if (!query.trim()) return;
    try {
      const res = await fetch(`http://localhost:4000/api/search?q=${query}`);
      const data = await res.json();
      setResults(data.results || []);
    } catch (err) {
      console.error("Error fetching cities:", err);
    }
  };

  const fetchWeather = async (lat, lon, timezone) => {
    try {
      const res = await fetch(
        `http://localhost:4000/api/weather?lat=${lat}&lon=${lon}&timezone=${timezone}`
      );
      const data = await res.json();
      setWeatherData(data);
      setLastUpdated(new Date().toLocaleTimeString());
      setResults([]);
    } catch (err) {
      console.error("Error fetching weather:", err);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchCities();
  };

  // Auto-refresh every 5 minutes
  useEffect(() => {
    if (!weatherData?.latitude || !weatherData?.longitude) return;

    const interval = setInterval(() => {
      fetchWeather(
        weatherData.latitude,
        weatherData.longitude,
        weatherData.timezone
      );
    }, 5 * 60 * 1000);

    return () => clearInterval(interval);
  }, [weatherData]);

  // Convert Celsius <-> Fahrenheit
  const convertTemp = (tempC) => {
    return isCelsius ? tempC : (tempC * 9) / 5 + 32;
  };

  const toggleUnit = () => {
    setIsCelsius((prev) => !prev);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-300 to-blue-500 flex flex-col items-center justify-center text-gray-800">
      <h1 className="text-3xl font-bold mb-6 text-white">🌤 Weather Now</h1>

      <form
        onSubmit={handleSearch}
        className="flex bg-white rounded-xl shadow-lg overflow-hidden w-[90%] max-w-xl"
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter city (e.g. London, Hyderabad)"
          className="flex-grow p-3 outline-none text-gray-700"
        />
        <button
          type="submit"
          className="bg-yellow-400 hover:bg-yellow-500 px-6 py-3 font-semibold"
        >
          Search
        </button>
      </form>

      {/* City Suggestions */}
      {results.length > 0 && (
        <ul className="bg-white shadow-md rounded-lg mt-4 w-[90%] max-w-xl">
          {results.map((city) => (
            <li
              key={`${city.latitude}-${city.longitude}`}
              className="p-3 hover:bg-blue-100 cursor-pointer"
              onClick={() =>
                fetchWeather(city.latitude, city.longitude, city.timezone)
              }
            >
              {city.name}, {city.country}
              {city.admin1 ? ` (${city.admin1})` : ""}
            </li>
          ))}
        </ul>
      )}

      {/* Weather Display */}
      {weatherData && weatherData.current_weather && (
        <div className="bg-white rounded-2xl shadow-lg mt-8 p-6 text-center w-[90%] max-w-sm">
          <h2 className="text-xl font-semibold mb-2">
            {weatherData.city || "Current Location"}
          </h2>
          <p className="text-gray-500 mb-4">
            {new Date(weatherData.current_weather.time).toLocaleString()}
          </p>

          <p className="text-6xl font-bold mb-2">
            {convertTemp(weatherData.current_weather.temperature).toFixed(1)}°
            {isCelsius ? "C" : "F"}
          </p>

          <p className="text-lg capitalize mb-3">
            {weatherData.current_weather.weathercode_text || "—"}
          </p>

          <div className="flex justify-center gap-6 mb-4 text-sm text-gray-600">
            <p>💨 {weatherData.current_weather.windspeed} km/h</p>
            <p>🌡 Feels like: —</p>
            <p>💧 Humidity: —</p>
          </div>

          {/* Switch Units Button */}
          <button
            onClick={toggleUnit}
            className="mt-2 bg-blue-500 text-white px-4 py-2 rounded-full hover:bg-blue-600 transition"
          >
            Switch to °{isCelsius ? "F" : "C"}
          </button>

          {/* Last Updated */}
          {lastUpdated && (
            <p className="text-sm text-gray-500 italic mt-3">
              Last updated: {lastUpdated}
            </p>
          )}
        </div>
      )}

      <footer className="mt-8 text-white text-sm">
        Built with ❤️ using React + Vite + Tailwind
      </footer>
    </div>
  );
}

export default App;
