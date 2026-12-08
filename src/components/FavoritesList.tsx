import type { City } from '../types/weather';
import './FavoritesList.css';

interface FavoritesListProps {
  favorites: City[];
  activeCityId: number | null;
  onSelectCity: (city: City) => void;
  onRemoveCity: (cityId: number) => void;
}

export function FavoritesList({
  favorites,
  activeCityId,
  onSelectCity,
  onRemoveCity,
}: FavoritesListProps) {
  if (favorites.length === 0) {
    return null;
  }

  return (
    <section className="favorites-section" aria-label="Обрані міста">
      <span className="favorites-label">Обрані:</span>
      <div className="favorites-list">
        {favorites.map((city) => {
          const isActive = city.id === activeCityId;
          const label = city.country ? `${city.name}, ${city.country}` : city.name;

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
                aria-label={`Видалити ${city.name} з обраного`}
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