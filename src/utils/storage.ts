import type { City } from '../types/weather';
import type { Language } from './i18n';

export type Theme = 'light' | 'dark';
export type TempUnit = 'C' | 'F';

const FAVORITES_KEY = 'weather_app_favorites';
const THEME_KEY = 'weather_app_theme';
const UNIT_KEY = 'weather_app_unit';
const LANG_KEY = 'weather_app_lang';

export function loadFavorites(): City[] {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    if (!raw) return [];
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
    // Ігноруємо помилку сховища
  }
}

export function loadTheme(): Theme {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function saveTheme(theme: Theme): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ігноруємо помилку сховища
  }
}

export function loadTempUnit(): TempUnit {
  try {
    const saved = localStorage.getItem(UNIT_KEY);
    return saved === 'F' ? 'F' : 'C';
  } catch {
    return 'C';
  }
}

export function saveTempUnit(unit: TempUnit): void {
  try {
    localStorage.setItem(UNIT_KEY, unit);
  } catch {
    // Ігноруємо помилку сховища
  }
}

export function loadLanguage(): Language {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    return saved === 'en' ? 'en' : 'uk';
  } catch {
    return 'uk';
  }
}

export function saveLanguage(lang: Language): void {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    // Ігноруємо помилку сховища
  }
}