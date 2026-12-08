import { useState, useEffect } from 'react';
import type { City, CurrentWeatherData } from '../types/weather';
import { getWeatherInfo, formatCityTime } from '../utils/weatherHelpers';
import './CurrentWeather.css';

interface CurrentWeatherProps {
  city: City;
  current: CurrentWeatherData;
  timezone: string;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export function CurrentWeather({
  city,
  current,
  timezone,
  isFavorite,
  onToggleFavorite,
}: CurrentWeatherProps) {
  const [localTime, setLocalTime] = useState(() => formatCityTime(timezone));

  useEffect(() => {
    setLocalTime(formatCityTime(timezone));

    const timerId = setInterval(() => {
      setLocalTime(formatCityTime(timezone));
    }, 30000);

    return () => clearInterval(timerId);
  }, [timezone]);

  const weatherInfo = getWeatherInfo(current.weatherCode);
  const locationSubtitle = [city.admin1, city.country].filter(Boolean).join(', ');

  return (
    <section className="card current-weather">
      <div className="current-header">
        <div>
          <h2 className="current-city">{city.name}</h2>
          {locationSubtitle && (
            <p className="current-location">{locationSubtitle}</p>
          )}
        </div>

        <div className="current-actions">
          {localTime && (
            <div className="current-time">
              Місцевий час: <span>{localTime}</span>
            </div>
          )}
          <button
            type="button"
            className={`favorite-toggle-btn ${isFavorite ? 'saved' : ''}`}
            onClick={onToggleFavorite}
          >
            {isFavorite ? '★ В обраному' : '☆ В обране'}
          </button>
        </div>
      </div>

      <div className="current-main">
        <span className="current-icon" role="img" aria-label={weatherInfo.label}>
          {weatherInfo.icon}
        </span>
        <div className="current-temp">
          {Math.round(current.temperature)}°C
        </div>
        <div className="current-desc">{weatherInfo.label}</div>
      </div>

      <div className="current-details">
        <div className="detail-item">
          <span className="detail-label">Відчувається як</span>
          <span className="detail-value">
            {Math.round(current.apparentTemperature)}°C
          </span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Вологість</span>
          <span className="detail-value">{current.humidity}%</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Вітер</span>
          <span className="detail-value">{Math.round(current.windSpeed)} км/год</span>
        </div>
      </div>
    </section>
  );
}