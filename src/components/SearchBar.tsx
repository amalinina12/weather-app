import { useState, useEffect, useRef } from 'react';
import type { City } from '../types/weather';
import { searchCities } from '../api/weatherApi';
import { translations, type Language } from '../utils/i18n';
import './SearchBar.css';

interface SearchBarProps {
  onSelectCity: (city: City) => void;
  lang: Language;
}

export function SearchBar({ onSelectCity, lang }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<City[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const t = translations[lang];

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 1) {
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
        const cities = await searchCities(trimmed, lang);
        if (!isCancelled) {
          setResults(cities);
        }
      } catch (err) {
        if (!isCancelled) {
          const message =
            err instanceof Error ? err.message : t.weatherSearchError;
          setSearchError(message);
          setResults([]);
        }
      } finally {
        if (!isCancelled) {
          setIsSearching(false);
        }
      }
    }, 300);

    return () => {
      isCancelled = true;
      clearTimeout(timeoutId);
    };
  }, [query, lang, t.weatherSearchError]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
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
        <span className="search-leading-icon" aria-hidden="true">
          🔍
        </span>
        <input
          type="text"
          className="search-input"
          placeholder={t.searchPlaceholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => {
            if (query.trim().length >= 1) {
              setIsOpen(true);
            }
          }}
        />
        {query && (
          <button
            type="button"
            className="search-clear-btn"
            onClick={handleClear}
            aria-label={t.clearSearch}
          >
            ✕
          </button>
        )}
      </div>

      {isOpen && (
        <div className="search-dropdown">
          {isSearching ? (
            <div className="search-status">{t.searching}</div>
          ) : searchError ? (
            <div className="search-status search-error">{searchError}</div>
          ) : results.length === 0 ? (
            <div className="search-status">{t.noCitiesFound}</div>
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
                      {city.countryCode ? (
                        <img
                          src={`https://flagcdn.com/w40/${city.countryCode.toLowerCase()}.png`}
                          alt={city.country ?? city.countryCode}
                          className="country-flag"
                          width={24}
                          height={18}
                          loading="lazy"
                        />
                      ) : (
                        <span className="country-flag-fallback">🌍</span>
                      )}

                      <div className="city-info">
                        <span className="city-name">{city.name}</span>
                        {locationDetails && (
                          <span className="city-details">{locationDetails}</span>
                        )}
                      </div>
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