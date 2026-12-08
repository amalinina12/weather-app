import type { DailyForecastItem } from '../types/weather';
import { formatDailyDate, getWeatherInfo } from '../utils/weatherHelpers';
import './DailyForecast.css';

interface DailyForecastProps {
  daily: DailyForecastItem[];
}

export function DailyForecast({ daily }: DailyForecastProps) {
  if (daily.length === 0) {
    return null;
  }

  return (
    <section className="card daily-section">
      <h3 className="section-title">Прогноз на 7 днів</h3>
      <div className="daily-list">
        {daily.map((day, index) => {
          const info = getWeatherInfo(day.weatherCode);

          return (
            <div key={day.date} className="daily-row">
              <span className="daily-date">
                {formatDailyDate(day.date, index)}
              </span>

              <div className="daily-condition">
                <span className="daily-icon" role="img" aria-label={info.label}>
                  {info.icon}
                </span>
                <span className="daily-desc">{info.label}</span>
              </div>

              <div className="daily-temps">
                <span className="temp-min">{Math.round(day.tempMin)}°</span>
                <span className="temp-divider">/</span>
                <span className="temp-max">{Math.round(day.tempMax)}°</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}