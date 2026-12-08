import type { City, WeatherData } from '../types/weather';
import { translations, type Language } from '../utils/i18n';
import {
  searchPopularByFirstLetter,
  findPopularCity,
} from '../utils/popularCities';

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const GEOCODING_GET_URL = 'https://geocoding-api.open-meteo.com/v1/get';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

const NETWORK_ERROR_MESSAGE: Record<Language, string> = {
  uk: 'Немає з’єднання з мережею. Перевірте підключення до інтернету та спробуйте ще раз.',
  en: 'No network connection. Please check your internet connection and try again.',
};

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

async function fetchWithNetworkHandling(
  url: string,
  lang: Language
): Promise<Response> {
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    throw new Error(NETWORK_ERROR_MESSAGE[lang]);
  }

  try {
    return await fetch(url);
  } catch {
    throw new Error(NETWORK_ERROR_MESSAGE[lang]);
  }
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

  const response = await fetchWithNetworkHandling(
    `${GEOCODING_URL}?${params.toString()}`,
    lang
  );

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

export async function localizeCity(
  city: City,
  lang: Language
): Promise<City> {
  const popularMatch = findPopularCity(city, lang);
  if (popularMatch) {
    return popularMatch;
  }

  try {
    const getParams = new URLSearchParams({
      id: city.id.toString(),
      language: lang,
      format: 'json',
    });

    const getResponse = await fetch(
      `${GEOCODING_GET_URL}?${getParams.toString()}`
    );
    if (getResponse.ok) {
      const item: GeocodingResultItem = await getResponse.json();
      if (item && item.name && item.name !== city.name) {
        return {
          id: item.id ?? city.id,
          name: item.name,
          latitude: item.latitude ?? city.latitude,
          longitude: item.longitude ?? city.longitude,
          country: item.country ?? city.country,
          countryCode: item.country_code ?? city.countryCode,
          admin1: item.admin1,
          population: item.population ?? city.population,
        };
      }
    }

    const searchParams = new URLSearchParams({
      name: city.name,
      count: '10',
      language: lang,
      format: 'json',
    });

    const searchResponse = await fetch(
      `${GEOCODING_URL}?${searchParams.toString()}`
    );
    if (searchResponse.ok) {
      const data = await searchResponse.json();
      const results: GeocodingResultItem[] = data.results ?? [];
      const closest = results.find(
        (r) =>
          Math.abs(r.latitude - city.latitude) < 0.2 &&
          Math.abs(r.longitude - city.longitude) < 0.2
      );

      if (closest) {
        return {
          id: closest.id ?? city.id,
          name: closest.name,
          latitude: closest.latitude,
          longitude: closest.longitude,
          country: closest.country ?? city.country,
          countryCode: closest.country_code ?? city.countryCode,
          admin1: closest.admin1,
          population: closest.population ?? city.population,
        };
      }
    }
  } catch {
    // Залишаємо поточні дані міста, якщо мережа недоступна
  }

  return city;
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
      'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m',
    hourly: 'temperature_2m,weather_code',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min',
    timezone: 'auto',
    forecast_days: '7',
  });

  const response = await fetchWithNetworkHandling(
    `${FORECAST_URL}?${params.toString()}`,
    lang
  );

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
      isDay: data.current.is_day === 1,
    },
    hourly,
    daily,
  };
}