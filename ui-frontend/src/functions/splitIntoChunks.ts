//splits speech text into sentence-sized chunks so playback starts quickly without browser cutoffs

export function splitIntoChunks(text: string): string[] {
  const trimmed = text.trim();
  if (!trimmed) return [];
  const chunks: string[] = [];
  let current = '';
  for (let i = 0; i < trimmed.length; i += 1) {
    const ch = trimmed[i];
    current += ch;
    const next = trimmed[i + 1];
    const isSentenceEnd =
      ch === '。' ||
      ch === '!' ||
      ch === '?' ||
      (ch === '.' && (next === undefined || /\s/.test(next)));
    if (isSentenceEnd) {
      const piece = current.trim();
      if (piece) chunks.push(piece);
      current = '';
    }
  }
  const tail = current.trim();
  if (tail) chunks.push(tail);
  return chunks;
}
