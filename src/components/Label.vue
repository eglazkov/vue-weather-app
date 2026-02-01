<template>
  <div class="flex flex-row gap-200 justify-between">
    <span class="font-bold">{{ label }}</span>
    <span v-if="!isLoading" class="font-medium">{{ text }}</span>
    <span
      v-else
      class="shimmer bg-linear-to-r from-gray-500 via-white to-gray-500 h-28 w-full rounded-lg bg-size-[200%_100%]"
    />
  </div>
</template>

<script setup lang="ts">
interface Labelprops {
  label: string;
  text: string;
  isLoading?: boolean;
  skeletonWidth?: number;
}
const { label, text, isLoading = true } = defineProps<Labelprops>();
</script>

<style scoped></style>
