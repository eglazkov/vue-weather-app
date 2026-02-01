export type TWeatherDay = {
  /** Идентификатор записи */
  id: string;
  dateString: string;
  /** День недели */
  shortDay: string;
  /** День недели, короткая запись */
  longDay: string;
  /** Температура */
  degree: string;
  /** Код погоды (солнечно) */
  weathercode: string;
  /** Влажность */
  humidity: string;
  /** Осадки */
  precipitationProbability: string;
  /** Скорость ветра */
  windSpeed: string;
  /** Населенный пункт */
  cityName: string;
  display_name?: string;
};

export type TCity = {
  lat: string;
  lon: string;
  name: string;
  display_name: string;
};

export interface WeatherResponse {
  latitude: number;
  longitude: number;
  generationtime_ms: number;
  utc_offset_seconds: number;
  timezone: string;
  timezone_abbreviation: string;
  elevation: number;
  daily_units: Dailyunits;
  daily: Daily;
}

interface Daily {
  time: string[];
  temperature_2m_mean: number[];
  precipitation_sum: number[];
  precipitation_probability_mean: number[];
  relative_humidity_2m_max: number[];
  wind_gusts_10m_max: number[];
  weathercode: number[];
}

interface Dailyunits {
  time: string;
  temperature_2m_mean: string;
  precipitation_sum: string;
  precipitation_probability_mean: string;
  relative_humidity_2m_max: string;
  wind_gusts_10m_max: string;
  weathercode: string;
}
