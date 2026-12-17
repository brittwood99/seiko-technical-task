//returns the given string or an em-dash placeholder when empty or missing

export function orDash(value?: string): string {
  return value ? value : '—';
}
