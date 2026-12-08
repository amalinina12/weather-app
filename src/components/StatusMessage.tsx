import { translations, type Language } from '../utils/i18n';
import './StatusMessage.css';

interface StatusMessageProps {
  isLoading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  emptyMessage?: string;
  lang: Language;
}

export function StatusMessage({
  isLoading = false,
  error = null,
  onRetry,
  emptyMessage,
  lang,
}: StatusMessageProps) {
  const t = translations[lang];

  if (isLoading) {
    return (
      <div className="card status-card" role="status" aria-live="polite">
        <div className="spinner" aria-hidden="true" />
        <p className="status-text">{t.loadingWeather}</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card status-card status-error-card" role="alert">
        <p className="status-error-text">{error}</p>
        {onRetry && (
          <button type="button" className="retry-btn" onClick={onRetry}>
            {t.retry}
          </button>
        )}
      </div>
    );
  }

  if (emptyMessage) {
    return (
      <div className="card status-card">
        <p className="status-text">{emptyMessage}</p>
      </div>
    );
  }

  return null;
}