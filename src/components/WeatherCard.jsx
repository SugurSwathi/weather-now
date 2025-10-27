const weatherCodeMap = {
  0: 'Clear',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Depositing rime fog',
  51: 'Light drizzle',
  53: 'Moderate drizzle',
  55: 'Dense drizzle',
  56: 'Freezing drizzle',
  57: 'Dense freezing drizzle',
  61: 'Slight rain',
  63: 'Moderate rain',
  65: 'Heavy rain',
  66: 'Freezing rain',
  67: 'Heavy freezing rain',
  71: 'Slight snow',
  73: 'Moderate snow',
  75: 'Heavy snow',
  77: 'Snow grains',
  80: 'Slight rain showers',
  81: 'Moderate rain showers',
  82: 'Violent rain showers',
  85: 'Slight snow showers',
  86: 'Heavy snow showers',
  95: 'Thunderstorm',
  96: 'Thunderstorm with slight hail',
  99: 'Thunderstorm with heavy hail'
}

export default function WeatherCard({ weather }) {
  if (!weather) return null
  const { temperature, windspeed, weathercode, time, name, country } = weather
  const desc = weatherCodeMap[weathercode] || 'Unknown'

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 w-80 text-center">
      <div className="flex justify-between items-center mb-4">
        <div className="text-left">
          <h2 className="text-lg font-semibold">{name}, {country}</h2>
          <p className="text-xs text-gray-500">{new Date(time).toLocaleString()}</p>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-5xl font-bold">{Math.round(temperature)}°C</p>
        <p className="text-sm text-gray-600 mt-1">{desc}</p>
      </div>

      <div className="flex justify-between text-sm text-gray-700 mt-4">
        <div>
          <p className="font-semibold">{Math.round(windspeed)} km/h</p>
          <p className="text-xs text-gray-500">Wind</p>
        </div>
        <div>
          <p className="font-semibold">--</p>
          <p className="text-xs text-gray-500">Feels like</p>
        </div>
        <div>
          <p className="font-semibold">--</p>
          <p className="text-xs text-gray-500">Humidity</p>
        </div>
      </div>
    </div>
  )
}
