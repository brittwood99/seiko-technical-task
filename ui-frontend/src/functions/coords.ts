//builds lat/lon query parameters for weather and forecast requests

export function coords(lat: number, lon: number) {
  return new URLSearchParams({ lat: String(lat), lon: String(lon) });
}
