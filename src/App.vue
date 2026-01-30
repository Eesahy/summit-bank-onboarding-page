<script setup>
// No logic needed here for now
</script>

<template>
  <template>
  <div class="bg-red-500 text-white p-4">
    Tailwind is working!
  </div>
</template>
  <!-- Global App Wrapper -->
  <div class="min-h-screen bg-gray-100 font-sans text-gray-800">
    <!-- Main Content -->
    <router-view />
  </div>
</template>

<style scoped>
/* Component-specific styles only */
</style>