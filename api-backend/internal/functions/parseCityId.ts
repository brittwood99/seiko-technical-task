//validates and converts a city id string into a positive integer

export function parseCityId(raw: string): number | null {
  const id = Number(raw);
  return Number.isInteger(id) && id > 0 ? id : null;
}