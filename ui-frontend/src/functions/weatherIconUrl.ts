//builds an OpenWeatherMap 2x weather condition icon URL

export function weatherIconUrl(icon: string): string {
  return `https://openweathermap.org/img/wn/${icon}@2x.png`;
}
