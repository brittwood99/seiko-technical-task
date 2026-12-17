//turns a 2-letter ISO country code into a localized country name offline using Intl.DisplayNames

export function countryNameFromCode(alpha2: string, locale: string): string {
  const code = alpha2.trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(code)) return alpha2;
  try {
    const display = new Intl.DisplayNames([locale], { type: 'region' });
    return display.of(code) ?? code;
  } catch {
    return code;
  }
}
