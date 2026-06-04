import { useEffect, useState } from 'react';
import ErrorMessage from './components/ErrorMessage.jsx';
import Loading from './components/Loading.jsx';
import SearchBar from './components/SearchBar.jsx';
import WeatherCard from './components/WeatherCard.jsx';
import { getWeatherByCity } from './services/weatherService.js';

const DEFAULT_CITY = import.meta.env.VITE_DEFAULT_CITY || 'London';

function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchWeather = async (city) => {
    const cityName = city.trim();

    if (!cityName) {
      setError('Please enter a city name.');
      setWeather(null);
      return;
    }

    try {
      setLoading(true);
      setError('');
      const weatherData = await getWeatherByCity(cityName);
      setWeather(weatherData);
    } catch (err) {
      setWeather(null);
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(DEFAULT_CITY);
  }, []);

  return (
    <main className="app-shell">
      <section className="weather-panel" aria-labelledby="app-title">
        <div className="heading-group">
          <p className="eyebrow">Live Weather</p>
          <h1 id="app-title">Weather App</h1>
          <p className="subtitle">Search any city for current conditions.</p>
        </div>

        <SearchBar onSearch={fetchWeather} disabled={loading} />

        <div className="result-area" aria-live="polite">
          {loading && <Loading />}
          {!loading && error && <ErrorMessage message={error} />}
          {!loading && !error && weather && <WeatherCard weather={weather} />}
        </div>
      </section>
    </main>
  );
}

export default App;
