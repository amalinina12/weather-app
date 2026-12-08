import { useState, useEffect, useRef } from 'react';
import type { City } from '../types/weather';
import { searchCities } from '../api/weatherApi';
import './SearchBar.css';

interface SearchBarProps {
  onSelectCity: (city: City) => void;
}

export function SearchBar({ onSelectCity }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<City[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setResults([]);
      setSearchError(null);
      setIsOpen(false);
      return;
    }

    let isCancelled = false;
    setIsSearching(true);
    setSearchError(null);
    setIsOpen(true);

    const timeoutId = setTimeout(async () => {
      try {
        const cities = await searchCities(trimmed);
        if (!isCancelled) {
          setResults(cities);
        }
      } catch (err) {
        if (!isCancelled) {
          const message = err instanceof Error ? err.message : 'Помилка пошуку';
          setSearchError(message);
          setResults([]);
        }
      } finally {
        if (!isCancelled) {
          setIsSearching(false);
        }
      }
    }, 400);

    return () => {
      isCancelled = true;
      clearTimeout(timeoutId);
    };
  }, [query]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function handleSelect(city: City) {
    onSelectCity(city);
    setQuery('');
    setResults([]);
    setIsOpen(false);
  }

  function handleClear() {
    setQuery('');
    setResults([]);
    setSearchError(null);
    setIsOpen(false);
  }

  return (
    <div className="search-container" ref={containerRef}>
      <div className="search-input-wrapper">
        <input
          type="text"
          className="search-input"
          placeholder="Введіть місто (наприклад, Київ або London)..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => {
            if (query.trim().length >= 2) {
              setIsOpen(true);
            }
          }}
        />
        {query && (
          <button
            type="button"
            className="search-clear-btn"
            onClick={handleClear}
            aria-label="Очистити пошук"
          >
            ✕
          </button>
        )}
      </div>

      {isOpen && (
        <div className="search-dropdown">
          {isSearching ? (
            <div className="search-status">Пошук міст...</div>
          ) : searchError ? (
            <div className="search-status search-error">{searchError}</div>
          ) : results.length === 0 ? (
            <div className="search-status">Міст не знайдено</div>
          ) : (
            <ul className="search-results">
              {results.map((city) => {
                const locationDetails = [city.admin1, city.country]
                  .filter(Boolean)
                  .join(', ');

                return (
                  <li key={city.id} className="search-result-item">
                    <button
                      type="button"
                      className="search-result-btn"
                      onClick={() => handleSelect(city)}
                    >
                      <span className="city-name">{city.name}</span>
                      {locationDetails && (
                        <span className="city-details">{locationDetails}</span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}