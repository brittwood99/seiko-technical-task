import type { ReactNode, RefObject } from 'react';
import type { translations } from './constants';

//async data-fetching state and loader signature shared by useAsync and AsyncContent
export type AsyncState<T> =
  | { status: 'loading' }
  | { status: 'error'; error: Error }
  | { status: 'success'; data: T };

export type Loader<T> = () => Promise<T>;

//city match returned from OpenWeatherMap geocoding search
export interface CityMatch {
  name: string;
  state?: string | null;
  country: string; // ISO alpha-2
  lat: number;
  lon: number;
}

//saved city record returned by the internal backend
export interface SavedCity extends CityMatch {
  id: number;
  created_at: string;
  updated_at: string;
}

//saved city record with optional event notes attached
export type SavedCityWithNotes = SavedCity & {
  notes?: string | null;
};

//currency details included in country responses
export interface Currency {
  code: string;
  name: string;
  symbol: string;
}

//country details returned by the backend country endpoint
export interface Country {
  names?: { common?: string; official?: string };
  codes?: { alpha_2?: string; alpha_3?: string };
  capitals?: Array<{ name: string }>;
  region?: string;
  subregion?: string;
  flag?: { url_svg?: string; url_png?: string };
  currencies?: Currency[];
}

//single weather condition item inside a weather reading
export interface WeatherCondition {
  main: string;
  description: string;
  icon: string;
}

//shared weather metrics returned by current weather and forecast endpoints
export interface WeatherReading {
  dt: number;
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
  };
  weather: WeatherCondition[];
  wind: { speed: number; deg: number; gust?: number };
  clouds: { all: number };
  visibility?: number;
}

//current weather response for a city
export interface CurrentWeather extends WeatherReading {
  name: string;
  timezone: number;
  rain?: { '1h'?: number };
  snow?: { '1h'?: number };
  sys: { country: string; sunrise: number; sunset: number };
}

//single 3-hourly forecast entry
export interface ForecastEntry extends WeatherReading {
  pop: number;
  rain?: { '3h'?: number };
  snow?: { '3h'?: number };
}

//5-day / 3-hourly forecast response for a city
export interface Forecast {
  list: ForecastEntry[];
  city: { name: string; country: string; timezone: number; sunrise: number; sunset: number };
}

//allowed text size, language, and theme preference values
export type FontSize = 'small' | 'medium' | 'large' | 'xlarge';
export type Language = 'en' | 'ja';
export type Theme = 'light' | 'dark';

//shape of the active language's translation dictionary
export type Translations = (typeof translations)[Language];

//values and actions exposed through AccessibilityContext
export interface AccessibilityContextValue {
  fontSize: FontSize;
  setFontSize: (size: FontSize) => void;
  lang: Language;
  setLang: (lang: Language) => void;
  locale: string;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  t: Translations;
  speechSupported: boolean;
  speakingId: string | null;
  toggleSpeak: (id: string, text: string) => void;
  stopSpeaking: () => void;
}

//return shape of the useSpeechSynthesis hook
export interface SpeechController {
  speechSupported: boolean;
  speakingId: string | null;
  toggleSpeak: (id: string, text: string) => void;
  stopSpeaking: () => void;
  resetWarmup: () => void;
}

//layout wrap measurement returned by measureBarWrap
export interface BarWrapMeasurement {
  wraps: boolean;
  firstRowHeight: number;
}

//component prop interfaces

export interface AccessibilityProviderProps {
  children: ReactNode;
}

export interface AsyncContentProps<T> {
  state: AsyncState<T>;
  loadingText?: string;
  errorPrefix?: string;
  isEmpty?: (data: T) => boolean;
  emptyText?: string;
  children: (data: T) => ReactNode;
}

export interface ChevronDownIconProps {
  className?: string;
}

export interface CityStripProps {
  saved: AsyncState<SavedCity[]>;
  savedList: SavedCityWithNotes[];
  selected: CityMatch | null;
  nowSeconds: number;
  stripOpen: boolean;
  onStripOpenChange: (open: boolean) => void;
  onSelectCity: (city: CityMatch) => void;
  onEditCity: (city: SavedCityWithNotes) => void;
}

export interface CitySummaryCardProps {
  cardId: string;
  city: CityMatch;
  notes?: string | null;
  isSelected: boolean;
  showSavedBadge?: boolean;
  nowSeconds: number;
  onSelect: (c: CityMatch) => void;
  onEdit?: () => void;
}

export interface CountryCardProps {
  alpha2: string;
}

export interface EditCityDialogProps {
  city: SavedCityWithNotes;
  onClose: () => void;
  onChanged: () => void;
}

export interface FlipClockProps {
  unixSeconds: number;
  timezoneOffset: number;
  ariaLabel: string;
  dateLabel?: string;
  size?: 'compact' | 'large';
  showSeconds?: boolean;
}

export interface ForecastCardProps {
  city: CityMatch;
}

export interface SaveCityButtonProps {
  city: CityMatch;
  onSaved: (saved: SavedCity) => void;
}

export interface SelectedCityDetailProps {
  selected: CityMatch | null;
  selectedSaved: SavedCityWithNotes | null;
  activeTimezone: number | null;
  nowSeconds: number;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onTimezone: (offset: number) => void;
  onEditCity: (city: SavedCityWithNotes) => void;
  onSaved: () => void;
}

export interface SpeakButtonProps {
  id: string;
  text: string;
  label: string;
  compact?: boolean;
  disabled?: boolean;
}

export interface WeatherCardProps {
  city: CityMatch;
  onTimezone?: (timezoneSeconds: number) => void;
}
