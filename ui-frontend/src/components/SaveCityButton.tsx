import { useState } from 'react';
import { saveCity } from '../functions/saveCity';
import { useAccessibility } from '../hooks/useAccessibility';
import type { SaveCityButtonProps } from '../types';

export function SaveCityButton({ city, onSaved }: SaveCityButtonProps) {
  const { t } = useAccessibility();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleClick() {
    setSaving(true);
    setError(null);
    try {
      onSaved(await saveCity(city));
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setSaving(false);
    }
  }

  const statusLabel = saving ? t.savingBtn : t.saveCityBtn;

  return (
    <span className="save-city">
      <button
        type="button"
        onClick={handleClick}
        disabled={saving}
        aria-label={`${statusLabel}: ${city.name}`}
        aria-busy={saving}
        title={statusLabel}
      >
        <svg
          className="save-city__icon"
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
          <polyline points="17 21 17 13 7 13 7 21" />
          <polyline points="7 3 7 8 15 8" />
        </svg>
      </button>
      {error && (
        <span role="alert" className="save-city__error">
          {t.failedToSave}: {error}
        </span>
      )}
    </span>
  );
}
