import { defineStore } from "pinia";

import type { TCity, TWeatherDay, WeatherResponse } from "@/types/weather";
import { nanoid } from "nanoid";

interface WeatherState {
  cityList: TCity[] | [];
  city: TCity | undefined;
  data: TWeatherDay[] | [];
  isLoading: boolean;
}

interface WeatherActions {
  getCityList(city: string): Promise<TCity[]>;
  setCity(city: TCity): Promise<void>;
  getWeatherData(): Promise<void>;
}

async function geocodeCity(city: string) {
  const url = `${import.meta.env.VITE_GEOCODE_API_URL}/search?format=json&q=${encodeURIComponent(city)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Geocode error");
  const data: TCity[] = await res.json();
  if (!data.length) throw new Error("City not found");
  return data;
}

export const useWeatherStore = defineStore<
  "weather",
  WeatherState,
  {},
  WeatherActions
>("weather", {
  state: () => {
    return {
      data: [],
      isLoading: true,
      cityList: [],
      city: undefined,
    };
  },
  actions: {
    async getCityList(city: string) {
      const cityList = await geocodeCity(city);
      this.cityList = cityList;
      return cityList;
    },
    async setCity(city: TCity) {
      this.city = city;
    },
    async getWeatherData() {
      if (!this.city) {
        return;
      }
      const { lat, lon, display_name, name } = this.city;

      const params = new URLSearchParams({
        latitude: String(lat),
        longitude: String(lon),
        daily: [
          "temperature_2m_mean",
          "precipitation_sum",
          "precipitation_probability_mean",
          "relative_humidity_2m_max",
          "wind_gusts_10m_max",
          "weathercode",
        ].join(","),
        forecast_days: "4",
        timezone: "auto",
      });
      try {
        this.isLoading = true;
        const response = await fetch(
          `${import.meta.env.VITE_WEATHER_API_URL}/forecast?${params.toString()}`,
        );
        if (response.status !== 200) {
          throw new Error("Invalid getting weather data!");
        }

        const data: WeatherResponse = await response.json();

        this.data = data.daily?.temperature_2m_mean.map((temp, index) => {
          const date = data?.daily?.time[index];
          return {
            id: nanoid(),
            shortDay: date
              ? new Date(date).toLocaleDateString("ru-RU", {
                  weekday: "short",
                })
              : "-",
            longDay: date
              ? new Date(date).toLocaleDateString("ru-RU", {
                  weekday: "long",
                })
              : "-",
            dateString: date
              ? new Date(date).toLocaleDateString("ru-RU", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })
              : "-",
            degree: `${String(temp)} ${data?.daily_units?.temperature_2m_mean}`,
            weathercode: String(data?.daily?.weathercode[index]),
            humidity: String(
              data?.daily?.relative_humidity_2m_max[index],
            ).concat("%"),
            precipitationProbability: String(
              data?.daily?.precipitation_probability_mean[index],
            ).concat("%"),
            windSpeed: String(data?.daily?.wind_gusts_10m_max[index]).concat(
              " км/ч",
            ),
            cityName: name,
            display_name,
          } as TWeatherDay;
        }) as TWeatherDay[];
      } catch (error) {
        console.log(error);
      } finally {
        this.isLoading = false;
      }
    },
  },
});
