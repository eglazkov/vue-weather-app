<template>
  <button
    v-on:click="onClick"
    class="w-full cursor-pointer p-14 text-center bg-linear-[90.8deg] from-[#90D9E0E5]/90 to-[#5460E6E5]/90 hover:from-[#5460E6E5]/90 hover:to-[#90D9E0E5]/90 rounded-[10px]"
  >
    <slot></slot>
  </button>
</template>

<script setup lang="ts">
interface ButtonProps {
  onClick?: () => void;
}

const { onClick } = defineProps<ButtonProps>();
</script>

<style scoped></style>
