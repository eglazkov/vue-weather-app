export function debounce(callbacK: Function, delay: number) {
  let timer: number;
  return function (...args: unknown[]) {
    clearTimeout(timer);
    timer = setTimeout(() => callbacK(...args), delay);
  };
}

export const defaultData = {
  dateString: "-",
  degree: "-",
  humidity: "-",
  id: "-",
  longDay: "-",
  precipitationProbability: "-",
  shortDay: "-",
  weathercode: "-",
  windSpeed: "-",
  cityName: "Москва",
};
