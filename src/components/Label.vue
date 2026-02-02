<template>
  <div class="flex flex-row gap-200 justify-between">
    <span class="font-bold">{{ label }}</span>
    <span v-if="!isLoading" class="font-medium">{{ text }}</span>
    <Shimmer v-else class="h-28 w-full" />
  </div>
</template>

<script setup lang="ts">
import { Shimmer } from "@/components";

interface Labelprops {
  label: string;
  text: string;
  isLoading?: boolean;
}
const { label, text, isLoading = true } = defineProps<Labelprops>();
</script>

<style scoped></style>
