import type { City } from '../types/weather';
import { translations, type Language } from '../utils/i18n';
import './FavoritesList.css';

interface FavoritesListProps {
  favorites: City[];
  activeCityId: number | null;
  onSelectCity: (city: City) => void;
  onRemoveCity: (cityId: number) => void;
  lang: Language;
}

export function FavoritesList({
  favorites,
  activeCityId,
  onSelectCity,
  onRemoveCity,
  lang,
}: FavoritesListProps) {
  if (favorites.length === 0) {
    return null;
  }

  const t = translations[lang];

  return (
    <section className="favorites-section" aria-label={t.favoritesLabel}>
      <span className="favorites-label">{t.favoritesLabel}</span>
      <div className="favorites-list">
        {favorites.map((city) => {
          const isActive = city.id === activeCityId;
          const label = city.country
            ? `${city.name}, ${city.country}`
            : city.name;

          return (
            <div
              key={city.id}
              className={`favorite-chip ${isActive ? 'active' : ''}`}
            >
              <button
                type="button"
                className="favorite-select-btn"
                onClick={() => onSelectCity(city)}
              >
                {label}
              </button>
              <button
                type="button"
                className="favorite-remove-btn"
                onClick={() => onRemoveCity(city.id)}
                aria-label={`${t.removeFavorite}: ${city.name}`}
              >
                ✕
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}