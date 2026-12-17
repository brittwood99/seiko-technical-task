import { localClockParts } from '../functions/localClockParts';
import type { FlipClockProps } from '../types';

export function FlipClock({
  unixSeconds,
  timezoneOffset,
  ariaLabel,
  dateLabel,
  size = 'large',
  showSeconds = true,
}: FlipClockProps) {
  const { hours, minutes, seconds } = localClockParts(unixSeconds, timezoneOffset);
  const fullTime = showSeconds ? `${hours}:${minutes}:${seconds}` : `${hours}:${minutes}`;

  return (
    <div className={size === 'compact' ? 'flip-clock flip-clock--compact' : 'flip-clock flip-clock--large'}>
      <time
        className="flip-clock__panels"
        dateTime={fullTime}
        aria-label={`${ariaLabel}: ${fullTime}${dateLabel ? `, ${dateLabel}` : ''}`}
      >
        <span className="flip-tile" aria-hidden="true">{hours}</span>
        <span className="flip-clock__sep" aria-hidden="true">:</span>
        <span className="flip-tile" aria-hidden="true">{minutes}</span>
        {showSeconds && (
          <>
            <span className="flip-clock__sep" aria-hidden="true">:</span>
            <span className="flip-tile flip-tile--accent" aria-hidden="true">{seconds}</span>
          </>
        )}
      </time>
      {dateLabel && (
        <span className="flip-clock__date" aria-hidden="true">
          {dateLabel}
        </span>
      )}
    </div>
  );
}
