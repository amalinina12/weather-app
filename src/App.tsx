import { useState, useEffect } from 'react';
import type { City, WeatherData } from './types/weather';
import { getWeather, localizeCity } from './api/weatherApi';
import {
  loadFavorites,
  saveFavorites,
  loadTheme,
  saveTheme,
  loadTempUnit,
  saveTempUnit,
  loadLanguage,
  saveLanguage,
  type Theme,
  type TempUnit,
} from './utils/storage';
import { translations, type Language } from './utils/i18n';
import { getDayThreeHourForecast } from './utils/weatherHelpers';
import { SearchBar } from './components/SearchBar';
import { FavoritesList } from './components/FavoritesList';
import { StatusMessage } from './components/StatusMessage';
import { CurrentWeather } from './components/CurrentWeather';
import { HourlyForecast } from './components/HourlyForecast';
import { DailyForecast } from './components/DailyForecast';
import './App.css';

type ForecastTab = 'today' | 'tomorrow' | 'week';

function App() {
  const [favorites, setFavorites] = useState<City[]>(() => loadFavorites());
  const [selectedCity, setSelectedCity] = useState<City | null>(
    () => loadFavorites()[0] ?? null
  );
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  const [activeTab, setActiveTab] = useState<ForecastTab>('today');
  const [theme, setTheme] = useState<Theme>(() => loadTheme());
  const [unit, setUnit] = useState<TempUnit>(() => loadTempUnit());
  const [lang, setLang] = useState<Language>(() => loadLanguage());

  const t = translations[lang];

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    saveTempUnit(unit);
  }, [unit]);

  useEffect(() => {
    saveLanguage(lang);
  }, [lang]);

  useEffect(() => {
    saveFavorites(favorites);
  }, [favorites]);

  useEffect(() => {
  let isCancelled = false;

  const syncCitiesLanguage = async () => {
    try {
      if (selectedCity) {
        const localized = await localizeCity(selectedCity, lang);

        if (!isCancelled) {
          setSelectedCity((prev) => {
            if (
              !prev ||
              (prev.name === localized.name &&
                prev.admin1 === localized.admin1 &&
                prev.country === localized.country)
            ) {
              return prev;
            }

            return localized;
          });
        }
      }

      if (favorites.length > 0) {
        const localizedFavorites = await Promise.all(
          favorites.map((fav) => localizeCity(fav, lang))
        );

        if (!isCancelled) {
          setFavorites(localizedFavorites);
        }
      }
    } catch (err) {
      console.error('Failed to localize cities:', err);
    }
  };

  syncCitiesLanguage();

  return () => {
    isCancelled = true;
  };
}, [lang]);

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
          selectedCity.longitude,
          lang
        );
        if (!isCancelled) {
          setWeather(data);
        }
      } catch (err) {
        if (!isCancelled) {
          const message =
            err instanceof Error ? err.message : t.networkError;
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
  }, [selectedCity, retryCount, lang, t.networkError]);

  function handleSelectCity(city: City) {
    setSelectedCity(city);
    setActiveTab('today');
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

  const todayDate = weather?.daily[0]?.date ?? '';
  const tomorrowDate = weather?.daily[1]?.date ?? '';

  const todayHourly =
    weather && todayDate
      ? getDayThreeHourForecast(weather.hourly, todayDate)
      : [];
  const tomorrowHourly =
    weather && tomorrowDate
      ? getDayThreeHourForecast(weather.hourly, tomorrowDate)
      : [];

  return (
    <div className="app-container">
      <header className="app-header">
      <header className="app-header">
  <div className="app-brand">
    <h1 className="app-title">{t.appTitle}</h1>
    <img
      src="./favicon.png"
      alt=""
      className="app-logo"
      width={36}
      height={36}
    />
  </div>

</header>
        <div className="header-controls">
          <div className="control-group" role="group" aria-label="Theme">
            <button
              type="button"
              className={`control-btn ${theme === 'light' ? 'active' : ''}`}
              onClick={() => setTheme('light')}
            >
              {t.themeLight}
            </button>
            <button
              type="button"
              className={`control-btn ${theme === 'dark' ? 'active' : ''}`}
              onClick={() => setTheme('dark')}
            >
              {t.themeDark}
            </button>
          </div>

          <div className="control-group" role="group" aria-label="Units">
            <button
              type="button"
              className={`control-btn ${unit === 'C' ? 'active' : ''}`}
              onClick={() => setUnit('C')}
            >
              °C
            </button>
            <button
              type="button"
              className={`control-btn ${unit === 'F' ? 'active' : ''}`}
              onClick={() => setUnit('F')}
            >
              °F
            </button>
          </div>

          <div className="control-group" role="group" aria-label="Language">
            <button
              type="button"
              className={`control-btn ${lang === 'uk' ? 'active' : ''}`}
              onClick={() => setLang('uk')}
            >
              UA
            </button>
            <button
              type="button"
              className={`control-btn ${lang === 'en' ? 'active' : ''}`}
              onClick={() => setLang('en')}
            >
              EN
            </button>
          </div>
        </div>
      </header>

      <main className="app-main">
        <SearchBar onSelectCity={handleSelectCity} lang={lang} />

        <FavoritesList
          favorites={favorites}
          activeCityId={selectedCity?.id ?? null}
          onSelectCity={handleSelectCity}
          onRemoveCity={handleRemoveFavorite}
          lang={lang}
        />

        {isLoading ? (
          <StatusMessage isLoading lang={lang} />
        ) : error ? (
          <StatusMessage error={error} onRetry={handleRetry} lang={lang} />
        ) : !selectedCity ? (
          <StatusMessage emptyMessage={t.emptyPrompt} lang={lang} />
        ) : (
          weather && (
            <>
              <CurrentWeather
                city={selectedCity}
                current={weather.current}
                timezone={weather.timezone}
                isFavorite={isCurrentFavorite}
                onToggleFavorite={handleToggleFavorite}
                unit={unit}
                lang={lang}
              />

              <div className="forecast-tabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'today'}
                  className={`tab-btn ${activeTab === 'today' ? 'active' : ''}`}
                  onClick={() => setActiveTab('today')}
                >
                  {t.tabToday}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'tomorrow'}
                  className={`tab-btn ${
                    activeTab === 'tomorrow' ? 'active' : ''
                  }`}
                  onClick={() => setActiveTab('tomorrow')}
                >
                  {t.tabTomorrow}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'week'}
                  className={`tab-btn ${activeTab === 'week' ? 'active' : ''}`}
                  onClick={() => setActiveTab('week')}
                >
                  {t.tabWeek}
                </button>
              </div>

              {activeTab === 'today' && (
                <HourlyForecast
                  items={todayHourly}
                  title={t.hourlyTodayTitle}
                  unit={unit}
                  lang={lang}
                />
              )}

              {activeTab === 'tomorrow' && (
                <HourlyForecast
                  items={tomorrowHourly}
                  title={t.hourlyTomorrowTitle}
                  unit={unit}
                  lang={lang}
                />
              )}

              {activeTab === 'week' && (
                <DailyForecast daily={weather.daily} unit={unit} lang={lang} />
              )}
            </>
          )
        )}
      </main>

      <footer className="app-footer">
        <p>
          {t.footerDataPrefix}{' '}
          <a
            href="https://open-meteo.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Open-Meteo Weather &amp; Geocoding API
          </a>
          . {t.footerFlagsPrefix}{' '}
          <a
            href="https://flagcdn.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            FlagCDN
          </a>
          .
        </p>
      </footer>
    </div>
  );
}

export default App;