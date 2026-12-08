import { useState, useEffect } from 'react';
import type { City, WeatherData } from './types/weather';
import { getWeather } from './api/weatherApi';
import { loadFavorites, saveFavorites } from './utils/storage';
import { SearchBar } from './components/SearchBar';
import { FavoritesList } from './components/FavoritesList';
import { StatusMessage } from './components/StatusMessage';
import { CurrentWeather } from './components/CurrentWeather';
import { HourlyForecast } from './components/HourlyForecast';
import { DailyForecast } from './components/DailyForecast';
import './App.css';

function App() {
  const [favorites, setFavorites] = useState<City[]>(() => loadFavorites());
  const [selectedCity, setSelectedCity] = useState<City | null>(
    () => loadFavorites()[0] ?? null
  );
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    saveFavorites(favorites);
  }, [favorites]);

  useEffect(() => {
    if (!selectedCity) {
      setWeather(null);
      setError(null);
      return;
    }

    let isCancelled = false;

    async function fetchCityWeather() {
      if (!selectedCity) return;

      setIsLoading(true);
      setError(null);

      try {
        const data = await getWeather(
          selectedCity.latitude,
          selectedCity.longitude
        );
        if (!isCancelled) {
          setWeather(data);
        }
      } catch (err) {
        if (!isCancelled) {
          const message =
            err instanceof Error
              ? err.message
              : 'Не вдалося завантажити дані про погоду. Перевірте підключення до інтернету.';
          setError(message);
          setWeather(null);
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    fetchCityWeather();

    return () => {
      isCancelled = true;
    };
  }, [selectedCity, retryCount]);

  function handleSelectCity(city: City) {
    setSelectedCity(city);
    setRetryCount((prev) => prev + 1);
  }

  function handleToggleFavorite() {
    if (!selectedCity) return;

    const exists = favorites.some((item) => item.id === selectedCity.id);
    if (exists) {
      setFavorites(favorites.filter((item) => item.id !== selectedCity.id));
    } else {
      setFavorites([selectedCity, ...favorites]);
    }
  }

  function handleRemoveFavorite(cityId: number) {
    setFavorites(favorites.filter((item) => item.id !== cityId));
  }

  function handleRetry() {
    setRetryCount((prev) => prev + 1);
  }

  const isCurrentFavorite = selectedCity
    ? favorites.some((item) => item.id === selectedCity.id)
    : false;

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">Прогноз погоди</h1>
      </header>

      <main className="app-main">
        <SearchBar onSelectCity={handleSelectCity} />

        <FavoritesList
          favorites={favorites}
          activeCityId={selectedCity?.id ?? null}
          onSelectCity={handleSelectCity}
          onRemoveCity={handleRemoveFavorite}
        />

        {isLoading ? (
          <StatusMessage isLoading />
        ) : error ? (
          <StatusMessage error={error} onRetry={handleRetry} />
        ) : !selectedCity ? (
          <StatusMessage emptyMessage="Введіть назву міста вище, щоб дізнатися поточну погоду та прогноз на 7 днів." />
        ) : (
          weather && (
            <>
              <CurrentWeather
                city={selectedCity}
                current={weather.current}
                timezone={weather.timezone}
                isFavorite={isCurrentFavorite}
                onToggleFavorite={handleToggleFavorite}
              />
              <HourlyForecast
                hourly={weather.hourly}
                timezone={weather.timezone}
              />
              <DailyForecast daily={weather.daily} />
            </>
          )
        )}
      </main>
    </div>
  );
}

export default App;