import { useAccessibility } from '../hooks/useAccessibility';
import type { SpeakButtonProps } from '../types';

//read-aloud toggle button for cards and headings using the browser Web Speech API

export function SpeakButton({
  id,
  text,
  label,
  compact = false,
  disabled = false,
}: SpeakButtonProps) {
  const { speechSupported, speakingId, toggleSpeak, t } = useAccessibility();
  if (!speechSupported) return null;

  const isSpeaking = speakingId === id;
  const accessibleLabel = isSpeaking ? t.stopReadingAria(label) : t.readCardAria(label);

  return (
    <button
      type="button"
      className={
        compact
          ? isSpeaking
            ? 'city-card__audio-btn is-speaking'
            : 'city-card__audio-btn'
          : isSpeaking
            ? 'audio-btn is-speaking'
            : 'audio-btn'
      }
      aria-pressed={isSpeaking}
      aria-label={accessibleLabel}
      title={accessibleLabel}
      onClick={() => toggleSpeak(id, text)}
      disabled={disabled || !text.trim()}
    >
      {isSpeaking ? (
        <svg
          className="audio-icon"
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="currentColor"
          aria-hidden="true"
        >
          <rect x="6" y="6" width="12" height="12" rx="1.5" />
        </svg>
      ) : (
        <svg
          className="audio-icon"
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
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" stroke="none" />
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
        </svg>
      )}
    </button>
  );
}
