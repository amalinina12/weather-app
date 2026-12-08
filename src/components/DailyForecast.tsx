import type { DailyForecastItem } from '../types/weather';
import {
  formatDailyDate,
  getWeatherInfo,
  formatTemperature,
} from '../utils/weatherHelpers';
import { translations, type Language } from '../utils/i18n';
import type { TempUnit } from '../utils/storage';
import './DailyForecast.css';

interface DailyForecastProps {
  daily: DailyForecastItem[];
  unit: TempUnit;
  lang: Language;
}

export function DailyForecast({ daily, unit, lang }: DailyForecastProps) {
  if (daily.length === 0) {
    return null;
  }

  const t = translations[lang];

  return (
    <section className="card daily-section">
      <h3 className="section-title">{t.dailyTitle}</h3>
      <div className="daily-list">
        {daily.map((day, index) => {
          const info = getWeatherInfo(day.weatherCode, lang);

          return (
            <div key={day.date} className="daily-row">
              <span className="daily-date">
                {formatDailyDate(day.date, index, lang)}
              </span>

              <div className="daily-condition">
                <span
                  className="daily-icon"
                  role="img"
                  aria-label={info.label}
                >
                  {info.icon}
                </span>
                <span className="daily-desc">{info.label}</span>
              </div>

              <div className="daily-temps">
                <span className="temp-min">
                  {formatTemperature(day.tempMin, unit)}°
                </span>
                <span className="temp-divider">/</span>
                <span className="temp-max">
                  {formatTemperature(day.tempMax, unit)}°
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}