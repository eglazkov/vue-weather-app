<template>
  <div class="p-55 bg-[#222831] text-[28px]/[100%] rounded-r-[25px]">
    <slot></slot>
    <div>
      <ul class="flex flex-row gap-1 w-full mb-70">
        <WeatherCard
          v-for="weatherDay in weatherDays"
          :key="weatherDay.id"
          :day="weatherDay.shortDay"
          :degree="weatherDay.degree"
          :weathercode="weatherDay.weathercode"
          :isActive="weatherDay.id === selectedDay"
          v-on:click="onSelect(weatherDay.id)"
        />
      </ul>
      <div class="flex flex-row">
        <div class="relative">
          <input
            v-if="showCityInput"
            v-model="cityInput"
            type="text"
            class="bg-[#272E37] text-[#3F4958] p-11 rounded-[10px] mr-12"
            placeholder="Введите город"
          />
          <div
            v-if="weatherStore.cityList.length > 0 && showCityInput"
            class="flex flex-col absolute top-70 max-h-150 w-full bg-[#272E37] text-[#3F4958] overflow-y-scroll p-4 scrollbar-thin scrollbar-hide"
          >
            <div
              v-for="city in weatherStore.cityList"
              v-on:click="() => onCitySelect(city)"
              class="cursor-pointer hover:bg-[#3F4958] hover:text-[#272E37] py-2 w-full"
            >
              {{ city.name }}
            </div>
          </div>
        </div>
        <Button v-if="showCityInput" v-on:click="toggleCitySelect()"
          >Отмена</Button
        >
        <Button v-on:click="toggleCitySelect()" v-else>Изменить город</Button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import WeatherCard from "@/components/WeatherCard.vue";
import Button from "@/components/Button.vue";
import { ref, watch } from "vue";
import type { TCity, TWeatherDay } from "@/types/weather";
import { useWeatherStore } from "@/stores/weather";
import { debounce } from "@/lib/helpers";

interface DaySelectProps {
  weatherDays: TWeatherDay[];
  selectedDay: string;
  onSelect: (id: string) => void;
}

const weatherStore = useWeatherStore();

const cityInput = defineModel<string>();
const showCityInput = ref(false);

const toggleCitySelect = function () {
  showCityInput.value = !showCityInput.value;
};

const onCitySelect = function (city: TCity) {
  weatherStore.setCity(city).then(() => {
    toggleCitySelect();
    localStorage.setItem("vue-weather-app_city", String(city.name));
    weatherStore.getWeatherData();
  });
};

const getCityList = debounce(weatherStore.getCityList, 500);

watch(cityInput, () => {
  cityInput.value && getCityList(cityInput.value);
});

const { weatherDays, selectedDay, onSelect } = defineProps<DaySelectProps>();
</script>

<style scoped></style>
