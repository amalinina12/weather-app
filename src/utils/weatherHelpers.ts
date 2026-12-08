
import type { HourlyForecastItem } from '../types/weather';
import { translations, type Language } from './i18n';
import type { TempUnit } from './storage';

export type WeatherSceneType =
  | 'clear'
  | 'partly-cloudy'
  | 'cloudy'
  | 'fog'
  | 'rain'
  | 'snow'
  | 'thunderstorm';

export type TimeOfDay = 'morning' | 'day' | 'evening' | 'night';

export interface WeatherInfo {
  label: string;
  icon: string;
  scene: WeatherSceneType;
}

export function getWeatherInfo(code: number, lang: Language): WeatherInfo {
  const labels = translations[lang].weatherCodes;

  if (code === 0) {
    return { label: labels.clear, icon: '☀️', scene: 'clear' };
  }
  if (code === 1 || code === 2) {
    return { label: labels.partlyCloudy, icon: '🌤️', scene: 'partly-cloudy' };
  }
  if (code === 3) {
    return { label: labels.cloudy, icon: '☁️', scene: 'cloudy' };
  }
  if (code === 45 || code === 48) {
    return { label: labels.fog, icon: '🌫️', scene: 'fog' };
  }
  if (code >= 51 && code <= 57) {
    return { label: labels.drizzle, icon: '🌦️', scene: 'rain' };
  }
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) {
    return { label: labels.rain, icon: '🌧️', scene: 'rain' };
  }
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    return { label: labels.snow, icon: '❄️', scene: 'snow' };
  }
  if (code >= 95 && code <= 99) {
    return { label: labels.thunderstorm, icon: '⛈️', scene: 'thunderstorm' };
  }

  return { label: labels.unknown, icon: '🌡️', scene: 'partly-cloudy' };
}

export function formatTemperature(tempCelsius: number, unit: TempUnit): number {
  if (unit === 'F') {
    return Math.round((tempCelsius * 9) / 5 + 32);
  }
  return Math.round(tempCelsius);
}

export function formatWindSpeed(
  speedKmh: number,
  unit: TempUnit,
  lang: Language
): string {
  if (unit === 'F') {
    const mph = Math.round(speedKmh * 0.621371);
    return lang === 'uk' ? `${mph} миль/год` : `${mph} mph`;
  }
  const kmh = Math.round(speedKmh);
  return lang === 'uk' ? `${kmh} км/год` : `${kmh} km/h`;
}

export function formatCityTime(timezone: string, lang: Language): string {
  const locale = lang === 'uk' ? 'uk-UA' : 'en-US';
  try {
    return new Intl.DateTimeFormat(locale, {
      timeZone: timezone,
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date());
  } catch {
    return '';
  }
}

export function formatHour(isoTime: string): string {
  return isoTime.slice(11, 16);
}

export function getDayThreeHourForecast(
  hourly: HourlyForecastItem[],
  dayDate: string
): HourlyForecastItem[] {
  const dayHours = hourly.filter((item) => item.time.startsWith(dayDate));
  return dayHours.filter((_, index) => index % 3 === 0);
}

export function formatDailyDate(
  dateStr: string,
  index: number,
  lang: Language
): string {
  if (index === 0) {
    return translations[lang].today;
  }

  const locale = lang === 'uk' ? 'uk-UA' : 'en-US';
  const date = new Date(`${dateStr}T12:00:00`);
  const formatted = new Intl.DateTimeFormat(locale, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  }).format(date);

  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

export function getCityTimeOfDay(timezone: string): TimeOfDay {
  try {
    const hourStr = new Intl.DateTimeFormat('en-GB', {
      timeZone: timezone,
      hour: '2-digit',
      hour12: false,
    }).format(new Date());

    const hour = parseInt(hourStr, 10) % 24;

    if (hour >= 6 && hour < 10) {
      return 'morning';
    }
    if (hour >= 10 && hour < 18) {
      return 'day';
    }
    if (hour >= 18 && hour < 22) {
      return 'evening';
    }
    return 'night';
  } catch {
    return 'day';
  }
}
