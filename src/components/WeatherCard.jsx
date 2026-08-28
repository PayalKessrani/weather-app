function WeatherCard({ weather }) {
  const iconUrl = `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`;

  return (
    <div className="weather-card">
      <div className="location">
        <h2>{weather.name}</h2>
        <p>{weather.sys.country}</p>
      </div>

      <div className="weather-main">
        <img
          src={iconUrl}
          alt={weather.weather[0].description}
        />

        <div>
          <h3>{Math.round(weather.main.temp)}°C</h3>
          <p className="condition">
            {weather.weather[0].description}
          </p>
        </div>
      </div>

      <div className="weather-details">
        <div className="detail">
          <span>💧</span>
          <div>
            <p>Humidity</p>
            <strong>{weather.main.humidity}%</strong>
          </div>
        </div>

        <div className="detail">
          <span>💨</span>
          <div>
            <p>Wind Speed</p>
            <strong>{weather.wind.speed} m/s</strong>
          </div>
        </div>

        <div className="detail">
          <span>🌡️</span>
          <div>
            <p>Feels Like</p>
            <strong>{Math.round(weather.main.feels_like)}°C</strong>
          </div>
        </div>

        <div className="detail">
          <span>📊</span>
          <div>
            <p>Pressure</p>
            <strong>{weather.main.pressure} hPa</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;