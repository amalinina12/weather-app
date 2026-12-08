import type { HourlyForecastItem } from '../types/weather';
import {
  formatHour,
  getWeatherInfo,
  formatTemperature,
} from '../utils/weatherHelpers';
import type { Language } from '../utils/i18n';
import type { TempUnit } from '../utils/storage';
import './HourlyForecast.css';

interface HourlyForecastProps {
  items: HourlyForecastItem[];
  title: string;
  unit: TempUnit;
  lang: Language;
}

export function HourlyForecast({
  items,
  title,
  unit,
  lang,
}: HourlyForecastProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section className="card hourly-section">
      <h3 className="section-title">{title}</h3>
      <div className="hourly-list">
        {items.map((item) => {
          const info = getWeatherInfo(item.weatherCode, lang);

          return (
            <div key={item.time} className="hourly-item">
              <span className="hourly-time">{formatHour(item.time)}</span>
              <span
                className="hourly-icon"
                role="img"
                aria-label={info.label}
              >
                {info.icon}
              </span>
              <span className="hourly-temp">
                {formatTemperature(item.temperature, unit)}°
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}