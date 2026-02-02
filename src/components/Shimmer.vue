<template>
  <div
    class="shimmer bg-linear-to-r from-gray-500 via-white to-gray-500 rounded-lg bg-size-[200%_100%]"
  />
</template>

<script setup lang="ts"></script>

<style scoped>
.shimmer {
  background-image: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0) 0%,
    rgba(255, 255, 255, 0.5) 50%,
    rgba(255, 255, 255, 0) 100%
  );
  background-size: 200% 100%;
  background-position: 200% 0;
  animation: shimmer 2.5s linear infinite;
}

@keyframes shimmer {
  from {
    background-position: -200% 0;
  }
  to {
    background-position: 200% 0;
  }
}
</style>
