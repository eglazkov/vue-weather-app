<template>
  <div class="h-666 w-493 rounded-[30px] bg-[url(/bg_image.png)] bg-cover">
    <div
      class="flex flex-col justify-between gap-y-200 h-full px-32 py-48 mb-84 rounded-[30px] bg-linear-[152.19deg] from-[#88EBEFE5]/90 to-[#535BE6E5]/90"
    >
      <div>
        <div v-if="!isLoading" class="text-[37px]/[100%] font-bold mb-16">
          {{ day }}
        </div>
        <Shimmer v-else class="h-37 w-1/2 mb-16" />
        <div v-if="!isLoading" class="text-[22px]/[100%] font-medium mb-13">
          {{ dateString }}
        </div>
        <Shimmer v-else class="h-22 w-1/3 mb-13" />
        <div
          v-if="!isLoading"
          :title="display_name"
          class="flex flex-row gap-8 items-center text-[20px]/[100%] font-semibold"
        >
          <LocationIcon fill="white" class="w-27 h-27" />
          {{ cityName }}
        </div>
        <Shimmer v-else class="h-20 w-1/4" />
      </div>
      <div>
        <div v-if="!isLoading" class="text-[50px]/[100%] font-bold mb-13">
          <component
            :is="weatherData.icon"
            class="fill-white w-95 h-95 mb-10"
          />
          {{ degree }}
        </div>
        <Shimmer v-else class="h-50 w-1/2 mb-13" />
        <div v-if="!isLoading" class="text-[30px]/[100%] font-bold">
          {{ weatherData.ruDescription }}
        </div>
        <Shimmer v-else class="h-30 w-1/8" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

import { Shimmer } from "@/components";
import { getWeatherByCode } from "@/types/weatherCode";
import LocationIcon from "~/icons/LocationIcon.svg";

interface CurrentDayCardProps {
  day: string;
  dateString: string;
  cityName: string;
  display_name?: string;
  degree: string;
  weatherCode: string;
  isLoading: boolean;
}

const weatherData = computed(() => getWeatherByCode(Number(weatherCode)));

const {
  day,
  dateString,
  cityName,
  display_name = "",
  degree,
  weatherCode = "0",
  isLoading,
} = defineProps<CurrentDayCardProps>();
</script>

<style scoped></style>
