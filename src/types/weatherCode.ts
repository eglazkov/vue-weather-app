import { defineAsyncComponent } from "vue";

// types/WeatherCode.ts
export interface WeatherCodeDescription {
  codes: number[]; // массив кодов (например [0], [1,2,3])
  description: string; // описание на английском
  ruDescription: string; // описание на русском
  icon: any; // имя иконки
  category: string; // категория ('clear', 'rain', etc.)
  hasThunderstorm?: boolean; // для кодов с грозой (*)
  hasHail?: boolean; // для кодов с градом (*)
}

export const WEATHER_CODES: WeatherCodeDescription[] = [
  // ☀️ Ясное небо
  {
    codes: [0],
    description: "Clear sky",
    ruDescription: "Ясное небо",
    icon: defineAsyncComponent(() => import("~/icons/SunIcon.svg")),
    category: "clear",
  },

  // ☁️ Облачность
  {
    codes: [1, 2, 3],
    description: "Mainly clear, partly cloudy, and overcast",
    ruDescription: "Переменная облачность",
    icon: defineAsyncComponent(() => import("~/icons/CloudyIcon.svg")),
    category: "cloudy",
  },

  // 🌫️ Туман
  {
    codes: [45, 48],
    description: "Fog and depositing rime fog",
    ruDescription: "Туман",
    icon: defineAsyncComponent(() => import("~/icons/FogIcon.svg")),
    category: "fog",
  },

  // 🌦️ Морось
  {
    codes: [51, 53, 55],
    description: "Drizzle: Light, moderate, and dense intensity",
    ruDescription: "Морось",
    icon: defineAsyncComponent(() => import("~/icons/DrizzleIcon.svg")),
    category: "drizzle",
  },

  // ❄️ Замерзающая морось
  {
    codes: [56, 57],
    description: "Freezing Drizzle: Light and dense intensity",
    ruDescription: "Замерзающая морось",
    icon: defineAsyncComponent(() => import("~/icons/FreezingIcon.svg")),
    category: "freezing",
  },

  // 🌧️ Дождь
  {
    codes: [61, 63, 65],
    description: "Rain: Slight, moderate and heavy intensity",
    ruDescription: "Дождь",
    icon: defineAsyncComponent(() => import("~/icons/RainIcon.svg")),
    category: "rain",
  },

  // ❄️ Замерзающий дождь
  {
    codes: [66, 67],
    description: "Freezing Rain: Light and heavy intensity",
    ruDescription: "Ледяной дождь",
    icon: defineAsyncComponent(() => import("~/icons/FreezingRainIcon.svg")),
    category: "freezing-rain",
  },

  // ☃️ Снег
  {
    codes: [71, 73, 75, 77],
    description: "Snow fall: Slight, moderate, and heavy intensity",
    ruDescription: "Снег",
    icon: defineAsyncComponent(() => import("~/icons/SnowIcon.svg")),
    category: "snow",
  },

  // 🌦️ Ливневый дождь
  {
    codes: [80, 81, 82],
    description: "Rain showers: Slight, moderate, and violent",
    ruDescription: "Ливень",
    icon: defineAsyncComponent(() => import("~/icons/ShowersIcon.svg")),
    category: "showers",
  },

  // ☃️ Снежный ливень
  {
    codes: [85, 86],
    description: "Snow showers slight and heavy",
    ruDescription: "Снежный ливень",
    icon: defineAsyncComponent(() => import("~/icons/ShowersIcon.svg")),
    category: "snow-showers",
  },

  // ⛈️ Гроза
  {
    codes: [95],
    description: "Thunderstorm: Slight or moderate",
    ruDescription: "Гроза",
    icon: defineAsyncComponent(() => import("~/icons/ThunderstormIcon.svg")),
    category: "thunderstorm",
    hasThunderstorm: true,
  },

  // ⛈️ Гроза с градом
  {
    codes: [96, 99],
    description: "Thunderstorm with slight and heavy hail",
    ruDescription: "Гроза с градом",
    icon: defineAsyncComponent(() => import("~/icons/ThunderstormIcon.svg")),
    category: "thunderstorm",
    hasThunderstorm: true,
    hasHail: true,
  },
];

// 🛠️ Утилиты
export function getWeatherByCode(code: number): WeatherCodeDescription {
  return (
    WEATHER_CODES.find((group) => group.codes.includes(code)) ||
    (WEATHER_CODES[0] as WeatherCodeDescription)
  );
}

export function isThunderstorm(code: number): boolean {
  return WEATHER_CODES.some(
    (group) => group.codes.includes(code) && group.hasThunderstorm,
  );
}

export type TWeatherIcon = Pick<WeatherCodeDescription, "icon" | "category">;
