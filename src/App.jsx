import { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_KEY = "5297d0d0e75dab7092fd97f9df233c26";

  const fetchWeather = async () => {
    if (!city) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      const data = await res.json();
      console.log(data);

      if (data.cod != 200) {
        throw new Error(data.message);
      }

      setWeather(data);
    } catch (err) {
      console.log(err);
      setError(err.message);
    }

    setLoading(false);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center relative overflow-hidden"
      style={{ backgroundImage: "url('https://www.carbonbrief.org/wp-content/uploads/2021/06/Blue-sky-with-clouds-1550x804.jpg')" }}
    >
      {/* 🌫️ Background Glass Blobs */}
      <div className="absolute w-72 h-72 bg-white/10 rounded-full blur-3xl top-10 left-10"></div>
      <div className="absolute w-96 h-96 bg-white/10 rounded-full blur-3xl bottom-10 right-10"></div>

      {/* 🧊 Main Glass Card */}
      <div className="relative z-10 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 w-[350px] shadow-xl">

        <h1 className="text-white text-center text-xl font-bold mb-4">
          🌦 Weather App
        </h1>

        {/* 🔍 Search */}
        <div className="flex items-center bg-white/10 rounded-xl p-2 border border-white/20 mb-4">
          <input
            type="text"
            placeholder="Enter city..."
            className="flex-1 bg-transparent outline-none text-white placeholder-white/60"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && fetchWeather()}
          />

          <button
            onClick={fetchWeather}
            className="bg-white/20 px-3 py-1 rounded-lg hover:bg-white/30 transition"
          >
            🔍
          </button>
        </div>

        {/* ⚠️ States */}
        {loading && <p className="text-white text-center">Loading...</p>}
        {error && <p className="text-red-300 text-center">{error}</p>}

        {/* 🌤 Weather Data */}
        {weather && (
          <div className="bg-white/10 p-4 rounded-xl border border-white/20 text-white text-center backdrop-blur-md">

            <h2 className="text-lg font-semibold">{weather.name}</h2>

            <p className="text-4xl font-bold">
              {Math.round(weather.main.temp)}°C
            </p>

            <p className="capitalize">
              {weather.weather[0].description}
            </p>

            <p className="text-sm mt-2">
              Humidity: {weather.main.humidity}%
            </p>

          </div>
        )}
      </div>
    </div>
  );
}

export default App;

