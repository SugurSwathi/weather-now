import { useState } from 'react'
import SearchBar from './components/SearchBar'
import WeatherCard from './components/WeatherCard'

export default function App() {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchWeather = async (city) => {
    setLoading(true)
    setError(null)
    setWeather(null)
    try {
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
      )
      if (!geoRes.ok) throw new Error('Geocoding request failed')
      const geoData = await geoRes.json()
      if (!geoData.results || geoData.results.length === 0) {
        throw new Error('City not found')
      }
      const { latitude, longitude, name, country } = geoData.results[0]
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
      )
      if (!weatherRes.ok) throw new Error('Weather request failed')
      const weatherData = await weatherRes.json()
      setWeather({
        name,
        country,
        ...weatherData.current_weather
      })
    } catch (err) {
      setError(err.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-start p-6">
      <header className="w-full max-w-xl mt-8 mb-6">
        <h1 className="text-3xl font-bold text-white text-center">🌤 Weather Now</h1>
        <p className="text-sm text-white/90 text-center mt-2">Quick current weather for any city (Open-Meteo)</p>
      </header>

      <main className="w-full max-w-xl bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-lg">
        <SearchBar onSearch={fetchWeather} />

        {loading && <p className="text-center mt-4">Loading…</p>}
        {error && <p className="text-center mt-4 text-red-600">{error}</p>}
        {weather && <div className="mt-6 flex justify-center"><WeatherCard weather={weather} /></div>}
      </main>

      <footer className="mt-6 text-sm text-white/80">
        Built with ❤️ using React + Vite + Tailwind
      </footer>
    </div>
  )
}
