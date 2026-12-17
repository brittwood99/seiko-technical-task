//shifts a UTC timestamp by the city's offset and formats it in the city's local time

export function localTime(
  unixSeconds: number,
  offsetSeconds: number,
  opts: Intl.DateTimeFormatOptions,
  locale?: string,
) {
  return new Date((unixSeconds + offsetSeconds) * 1000).toLocaleString(locale, {
    ...opts,
    timeZone: 'UTC',
  });
}
