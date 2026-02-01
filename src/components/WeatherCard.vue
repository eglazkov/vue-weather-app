<template>
  <li
    v-if="!weatherStore.isLoading"
    v-on:click="onClick"
    data-isActive="isActive"
    :class="isActive && 'text-black bg-white pointer-events-none'"
    class="cursor-pointer flex flex-col gap-15 justify-between bg-[#272E37] hover:bg-[#3A434F] w-134 items-center py-20 rounded-[10px] text-[20px]"
  >
    <component
      :is="weatherData.icon"
      class="text-white w-55 h-55"
      :class="isActive && 'invert'"
    />
    <div>{{ day }}</div>
    <div class="font-bold">{{ degree }}</div>
  </li>
  <div
    v-else
    class="shimmer bg-linear-to-r from-gray-500 via-white to-gray-500 bg-size-[200%_100%] w-134 h-177 rounded-[10px]"
  />
</template>

<script setup lang="ts">
import { useWeatherStore } from "@/stores/weather";
import { getWeatherByCode } from "@/types/weatherCode";
import { computed } from "vue";

interface WeatherCardProps {
  day: string;
  degree: string;
  weathercode: string;
  isActive?: boolean;
  onClick: () => void;
}
const weatherStore = useWeatherStore();
const weatherData = computed(() => getWeatherByCode(Number(weathercode)));

const {
  day,
  degree,
  weathercode,
  isActive = false,
  onClick,
} = defineProps<WeatherCardProps>();
</script>

<style scoped></style>
