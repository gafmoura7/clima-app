import { useState } from 'react';
import axios from 'axios';
import './App.css';

interface WeatherData {
  city: string;
  temperature: number;
  feels_like: number;
  humidity: number;
  description: string;
  wind_speed: number;
}

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchWeather = async () => {
    if (!city) return;
    setLoading(true);
    setError('');

    try {
      const response = await axios.get(`http://localhost:3001/weather/${city}`);
      setWeather(response.data);
    } catch {
      setError('Cidade não encontrada!');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') fetchWeather();
  };

  return (
    <div className="container">
      <h1>🌤️ Clima hoje</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Digite uma cidade..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button onClick={fetchWeather}>Buscar</button>
      </div>

      {loading && <p>Carregando...</p>}
      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="weather-card">
          <h2>{weather.city}</h2>
          <p className="description">{weather.description}</p>
          <p className="temperature">{Math.round(weather.temperature)}°C</p>
          <div className="details">
            <div className="detail-item">
              <span>Sensação</span>
              <strong>{Math.round(weather.feels_like)}°C</strong>
            </div>
            <div className="detail-item">
              <span>Umidade</span>
              <strong>{weather.humidity}%</strong>
            </div>
            <div className="detail-item">
              <span>Vento</span>
              <strong>{weather.wind_speed} m/s</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;