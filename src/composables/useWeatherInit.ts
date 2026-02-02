import { computed, onMounted } from "vue";
import { useWeatherStore } from "@/stores/weather";
import type { TWeatherDay } from "@/types/weather";
import { defaultData } from "@/lib/helpers";

export function useWeatherInit(defaultCity = "Москва") {
  const weatherStore = useWeatherStore();

  onMounted(() => {
    weatherStore
      .getCityList(localStorage.getItem("vue-weather-app_city") || defaultCity)
      .then((resp) => {
        if (resp?.length > 0 && resp?.[0]) {
          weatherStore.setCity(resp?.[0]).then(() => {
            localStorage.setItem(
              "vue-weather-app_city",
              String(resp?.[0]?.name),
            );
            weatherStore.getWeatherData();
          });
        }
      });
  });
  const weatherDays = computed<TWeatherDay[]>(() => {
    const days =
      weatherStore.data?.length > 0
        ? weatherStore.data
        : Array(4).fill(defaultData);
    return days;
  });
  return { weatherDays, weatherStore };
}
