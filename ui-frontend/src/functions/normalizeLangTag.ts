//normalizes browser locale tags (e.g. en_GB -> en-gb) for consistent voice matching

export function normalizeLangTag(tag: string): string {
  return tag.replace(/_/g, '-').toLowerCase();
}
