//formats a numeric temperature as rounded degrees Celsius

export function degrees(n: number): string {
  return `${Math.round(n)}°C`;
}
