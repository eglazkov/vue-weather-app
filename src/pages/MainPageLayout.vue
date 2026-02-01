<template>
  <div
    class="grid place-items-center self-center w-full min-h-screen select-none"
  >
    <div class="flex flex-row items-center">
      <CurrentDayCard
        :day="currentWeather.longDay"
        :date-string="currentWeather.dateString"
        :city-name="currentWeather.cityName"
        :display_name="currentWeather.display_name"
        :degree="currentWeather.degree"
        :weatherCode="currentWeather.weathercode"
        :isLoading="weatherStore.isLoading"
      />
      <DaySelect
        @select="daySelect"
        :weather-days="weatherDays"
        :selected-day="selectedDay"
      >
        <div class="flex flex-col gap-16 mb-80">
          <Label
            label="ВЛАЖНОСТЬ"
            :text="currentWeather.humidity"
            :isLoading="weatherStore.isLoading"
          />
          <Label
            label="ОСАДКИ"
            :text="currentWeather.precipitationProbability"
            :isLoading="weatherStore.isLoading"
          />
          <Label
            label="ВЕТЕР"
            :text="currentWeather.windSpeed"
            :isLoading="weatherStore.isLoading"
          />
        </div>
      </DaySelect>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from "vue";

import { useWeatherStore } from "@/stores/weather";

import CurrentDayCard from "@/components/CurrentDayCard.vue";
import DaySelect from "@/components/DaySelect.vue";
import Label from "@/components/Label.vue";
import type { TWeatherDay } from "@/types/weather";
import { defaultData } from "@/lib/helpers";

const weatherStore = useWeatherStore();

onMounted(() => {
  weatherStore
    .getCityList(localStorage.getItem("vue-weather-app_city") || "Москва")
    .then((resp) => {
      if (resp?.length > 0 && resp?.[0]) {
        weatherStore.setCity(resp?.[0]).then(() => {
          localStorage.setItem("vue-weather-app_city", String(resp?.[0]?.name));
          weatherStore.getWeatherData();
        });
      }
    });
});

const selectedDay = ref<string>("");
const weatherDays = computed<TWeatherDay[]>(() => {
  const days =
    weatherStore.data?.length > 0
      ? weatherStore.data
      : Array(4).fill(defaultData);
  selectedDay.value = days?.[0]?.id || "";
  return days;
});
const currentWeather = computed<TWeatherDay>(
  () =>
    weatherDays.value.find((day) => day.id === selectedDay.value) ||
    defaultData,
);

const daySelect = function (id: string) {
  selectedDay.value = id;
};
</script>

<style scoped></style>
