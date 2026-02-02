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
import { computed, ref, watch } from "vue";

import { CurrentDayCard, DaySelect, Label } from "@/components";
import type { TWeatherDay } from "@/types/weather";
import { defaultData } from "@/lib/helpers";
import { useWeatherInit } from "@/composables/useWeatherInit";

const { weatherDays, weatherStore } = useWeatherInit();
const selectedDay = ref<string>("");

const currentWeather = computed<TWeatherDay>(
  () =>
    weatherDays.value.find((day) => day.id === selectedDay.value) ||
    defaultData,
);

const daySelect = function (id: string) {
  selectedDay.value = id;
};

watch(
  weatherDays,
  () => {
    selectedDay.value = weatherDays.value?.[0]?.id || "";
  },
  { immediate: true },
);
</script>

<style scoped></style>
