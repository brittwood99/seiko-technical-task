//returns the current UTC timestamp formatted as YYYY-MM-DD HH:MM:SS
//for saved city records

export function nowTimestamp(): string {
  return new Date().toISOString().replace('T', ' ').slice(0, 19);
}
