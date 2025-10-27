import { useState } from 'react'

export default function SearchBar({ onSearch }) {
  const [city, setCity] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!city) return
    onSearch(city)
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        className="flex-1 p-3 rounded-lg border border-white/30 bg-white/20 placeholder-white/70 text-white outline-none"
        placeholder="Enter city (e.g. London, Hyderabad)"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button
        type="submit"
        className="px-4 py-3 rounded-lg bg-yellow-400 text-black font-semibold shadow"
      >
        Search
      </button>
    </form>
  )
}
