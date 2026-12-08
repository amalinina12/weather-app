import type { City } from '../types/weather';

const FAVORITES_KEY = 'weather_app_favorites';

export function loadFavorites(): City[] {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveFavorites(cities: City[]): void {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(cities));
  } catch {
    // Ігноруємо помилку, якщо сховище переповнене або заблоковане
  }
}