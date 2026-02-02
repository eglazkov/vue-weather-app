import type { TWeatherDay } from "@/types/weather";

export function debounce(callbacK: Function, delay: number) {
  let timer: number;
  return function (...args: unknown[]) {
    clearTimeout(timer);
    timer = setTimeout(() => callbacK(...args), delay);
  };
}

export const defaultData: TWeatherDay = {
  dateString: "-",
  degree: "-",
  humidity: "-",
  id: "-",
  longDay: "-",
  precipitationProbability: "-",
  display_name: "-",
  shortDay: "-",
  weathercode: "-",
  windSpeed: "-",
  cityName: "Москва",
};
