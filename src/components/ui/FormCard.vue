<template>
  <div class="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
    <div v-if="title" class="bg-gray-50 px-6 py-4 border-b border-gray-200">
      <h3 class="font-semibold text-gray-800">{{ title }}</h3>
    </div>
    <div class="p-6"><slot/></div>
  </div>
</template>

<script setup>
defineProps({ title: String })
</script>
