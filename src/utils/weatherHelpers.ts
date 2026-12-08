import type { HourlyForecastItem } from '../types/weather';

export interface WeatherInfo {
  label: string;
  icon: string;
}

export function getWeatherInfo(code: number): WeatherInfo {
  if (code === 0) {
    return { label: 'Ясно', icon: '☀️' };
  }
  if (code === 1 || code === 2) {
    return { label: 'Переважно ясно', icon: '🌤️' };
  }
  if (code === 3) {
    return { label: 'Хмарно', icon: '☁️' };
  }
  if (code === 45 || code === 48) {
    return { label: 'Туман', icon: '🌫️' };
  }
  if (code >= 51 && code <= 57) {
    return { label: 'Мряка', icon: '🌦️' };
  }
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) {
    return { label: 'Дощ', icon: '🌧️' };
  }
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    return { label: 'Сніг', icon: '❄️' };
  }
  if (code >= 95 && code <= 99) {
    return { label: 'Гроза', icon: '⛈️' };
  }

  return { label: 'Невідомо', icon: '🌡️' };
}

export function formatCityTime(timezone: string): string {
  try {
    return new Intl.DateTimeFormat('uk-UA', {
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

export function getThreeHourForecast(
  hourly: HourlyForecastItem[],
  timezone: string
): HourlyForecastItem[] {
  const currentCityIso = new Intl.DateTimeFormat('sv-SE', {
    timeZone: timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
    .format(new Date())
    .replace(' ', 'T');

  const upcomingHours = hourly.filter((item) => item.time >= currentCityIso);

  return upcomingHours.slice(0, 24).filter((_, index) => index % 3 === 0);
}
export function formatDailyDate(dateStr: string, index: number): string {
  if (index === 0) {
    return 'Сьогодні';
  }

  const date = new Date(`${dateStr}T12:00:00`);
  const formatted = new Intl.DateTimeFormat('uk-UA', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  }).format(date);

  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}