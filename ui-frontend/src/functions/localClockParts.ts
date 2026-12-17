//splits a city's local timestamp into zero-padded hours, minutes, and seconds for the flip clock

export function localClockParts(unixSeconds: number, offsetSeconds: number) {
  const shifted = new Date((unixSeconds + offsetSeconds) * 1000);
  const pad = (n: number) => String(n).padStart(2, '0');
  return {
    hours: pad(shifted.getUTCHours()),
    minutes: pad(shifted.getUTCMinutes()),
    seconds: pad(shifted.getUTCSeconds()),
  };
}
