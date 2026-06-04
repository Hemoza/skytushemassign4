function WeatherCard({ weather }) {
  const iconCode = weather.weather?.[0]?.icon;
  const iconUrl = iconCode ? `https://openweathermap.org/img/wn/${iconCode}@2x.png` : '';
  const condition = weather.weather?.[0]?.description || 'Unavailable';
  const temperature = Math.round(weather.main.temp);
  const windSpeed = weather.wind.speed.toFixed(1);

  return (
    <article className="weather-card">
      <div className="weather-main">
        <div>
          <h2>{weather.name}</h2>
          <p className="condition">{condition}</p>
        </div>
        {iconUrl && <img src={iconUrl} alt={`${condition} weather icon`} />}
      </div>

      <p className="temperature">{temperature}&deg;C</p>

      <div className="weather-stats">
        <div>
          <span>Humidity</span>
          <strong>{weather.main.humidity}%</strong>
        </div>
        <div>
          <span>Wind Speed</span>
          <strong>{windSpeed} m/s</strong>
        </div>
      </div>
    </article>
  );
}

export default WeatherCard;
