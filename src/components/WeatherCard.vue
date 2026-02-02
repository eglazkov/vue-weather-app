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
  <Shimmer v-else class="w-134 h-177" />
</template>

<script setup lang="ts">
import { computed } from "vue";

import { Shimmer } from "@/components";
import { useWeatherStore } from "@/stores/weather";
import { getWeatherByCode } from "@/types/weatherCode";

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
