import type { City, WeatherData } from '../types/weather';
import { translations, type Language } from '../utils/i18n';
import { searchPopularByFirstLetter } from '../utils/popularCities';

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

interface GeocodingResultItem {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  country_code?: string;
  admin1?: string;
  population?: number;
}

export async function searchCities(
  query: string,
  lang: Language
): Promise<City[]> {
  const trimmedQuery = query.trim();
  if (trimmedQuery.length === 0) {
    return [];
  }

  if (trimmedQuery.length === 1) {
    return searchPopularByFirstLetter(trimmedQuery, lang);
  }

  const params = new URLSearchParams({
    name: trimmedQuery,
    count: '15',
    language: lang,
    format: 'json',
  });

  const response = await fetch(`${GEOCODING_URL}?${params.toString()}`);
  if (!response.ok) {
    throw new Error(translations[lang].weatherSearchError);
  }

  const data = await response.json();
  const rawResults: GeocodingResultItem[] = data.results ?? [];

  const mappedCities: City[] = rawResults.map((item) => ({
    id: item.id,
    name: item.name,
    latitude: item.latitude,
    longitude: item.longitude,
    country: item.country,
    countryCode: item.country_code,
    admin1: item.admin1,
    population: item.population ?? 0,
  }));

  return mappedCities
    .sort((a, b) => (b.population ?? 0) - (a.population ?? 0))
    .slice(0, 10);
}

export async function getWeather(
  latitude: number,
  longitude: number,
  lang: Language
): Promise<WeatherData> {
  const params = new URLSearchParams({
    latitude: latitude.toString(),
    longitude: longitude.toString(),
    current:
      'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m',
    hourly: 'temperature_2m,weather_code',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min',
    timezone: 'auto',
    forecast_days: '7',
  });

  const response = await fetch(`${FORECAST_URL}?${params.toString()}`);
  if (!response.ok) {
    throw new Error(translations[lang].weatherLoadError);
  }

  const data = await response.json();

  const hourly = data.hourly.time.map((time: string, index: number) => ({
    time,
    temperature: data.hourly.temperature_2m[index],
    weatherCode: data.hourly.weather_code[index],
  }));

  const daily = data.daily.time.map((date: string, index: number) => ({
    date,
    weatherCode: data.daily.weather_code[index],
    tempMax: data.daily.temperature_2m_max[index],
    tempMin: data.daily.temperature_2m_min[index],
  }));

  return {
    timezone: data.timezone,
    current: {
      temperature: data.current.temperature_2m,
      apparentTemperature: data.current.apparent_temperature,
      humidity: data.current.relative_humidity_2m,
      windSpeed: data.current.wind_speed_10m,
      weatherCode: data.current.weather_code,
      isDay: false
    },
    hourly,
    daily,
  };
}