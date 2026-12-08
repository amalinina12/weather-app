import type { HourlyForecastItem } from '../types/weather';
import { getThreeHourForecast, formatHour, getWeatherInfo } from '../utils/weatherHelpers';
import './HourlyForecast.css';

interface HourlyForecastProps {
  hourly: HourlyForecastItem[];
  timezone: string;
}

export function HourlyForecast({ hourly, timezone }: HourlyForecastProps) {
  const items = getThreeHourForecast(hourly, timezone);

  if (items.length === 0) {
    return null;
  }

  return (
    <section className="card hourly-section">
      <h3 className="section-title">Погодинний прогноз (кожні 3 години)</h3>
      <div className="hourly-list">
        {items.map((item) => {
          const info = getWeatherInfo(item.weatherCode);

          return (
            <div key={item.time} className="hourly-item">
              <span className="hourly-time">{formatHour(item.time)}</span>
              <span className="hourly-icon" role="img" aria-label={info.label}>
                {info.icon}
              </span>
              <span className="hourly-temp">{Math.round(item.temperature)}°</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}