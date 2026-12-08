import { useState, useEffect } from 'react';
import type { City, CurrentWeatherData } from '../types/weather';
import {
  getWeatherInfo,
  formatCityTime,
  getCityTimeOfDay,
  formatTemperature,
  formatWindSpeed,
} from '../utils/weatherHelpers';
import { translations, type Language } from '../utils/i18n';
import type { TempUnit } from '../utils/storage';
import { WeatherAnimation } from './WeatherAnimation';
import './CurrentWeather.css';

interface CurrentWeatherProps {
  city: City;
  current: CurrentWeatherData;
  timezone: string;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  unit: TempUnit;
  lang: Language;
}

export function CurrentWeather({
  city,
  current,
  timezone,
  isFavorite,
  onToggleFavorite,
  unit,
  lang,
}: CurrentWeatherProps) {
  const [localTime, setLocalTime] = useState(() =>
    formatCityTime(timezone, lang)
  );
  const [timeOfDay, setTimeOfDay] = useState(() =>
    getCityTimeOfDay(timezone)
  );
  const t = translations[lang];

  useEffect(() => {
    setLocalTime(formatCityTime(timezone, lang));
    setTimeOfDay(getCityTimeOfDay(timezone));

    const timerId = setInterval(() => {
      setLocalTime(formatCityTime(timezone, lang));
      setTimeOfDay(getCityTimeOfDay(timezone));
    }, 30000);

    return () => clearInterval(timerId);
  }, [timezone, lang]);

  const weatherInfo = getWeatherInfo(current.weatherCode, lang);
  const locationSubtitle = [city.admin1, city.country]
    .filter(Boolean)
    .join(', ');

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
              {t.localTime} <span>{localTime}</span>
            </div>
          )}
          <button
            type="button"
            className={`favorite-toggle-btn ${isFavorite ? 'saved' : ''}`}
            onClick={onToggleFavorite}
          >
            {isFavorite ? t.inFavorites : t.addToFavorites}
          </button>
        </div>
      </div>

      <div className="current-main">
        <WeatherAnimation
          scene={weatherInfo.scene}
          timeOfDay={timeOfDay}
          label={weatherInfo.label}
        />
        <div className="current-main-scrim" aria-hidden="true" />
        <div className="current-temp-block">
          <div className="current-temp">
            {formatTemperature(current.temperature, unit)}°{unit}
          </div>
          <div className="current-desc">{weatherInfo.label}</div>
        </div>
      </div>

      <div className="current-details">
        <div className="detail-item">
          <span className="detail-label">{t.feelsLike}</span>
          <span className="detail-value">
            {formatTemperature(current.apparentTemperature, unit)}°{unit}
          </span>
        </div>
        <div className="detail-item">
          <span className="detail-label">{t.humidity}</span>
          <span className="detail-value">{current.humidity}%</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">{t.wind}</span>
          <span className="detail-value">
            {formatWindSpeed(current.windSpeed, unit, lang)}
          </span>
        </div>
      </div>
    </section>
  );
}