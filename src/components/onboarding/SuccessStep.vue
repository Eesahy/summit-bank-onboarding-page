<template>
  <div class="text-center space-y-6">
    <h2 class="text-2xl font-bold text-green-600">🎉 Success!</h2>
    <p class="text-gray-700">
      Your onboarding application has been submitted successfully.
    </p>

    <button @click="$emit('submit')" class="btn-primary">
      Finish
    </button>
  </div>
</template>

<script setup>
const emit = defineEmits(['submit'])
</script>

<style scoped>
.btn-primary {
  background-color: #AF1F23;
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
}
</style>
