<template>
  <div class="space-y-3">
    <label :for="id" class="block text-sm font-medium text-gray-700">
      {{ label }}
      <span v-if="required" class="text-red-500">*</span>
    </label>
    <select
      :id="id"
      :value="modelValue"
      @change="$emit('update:modelValue', $event.target.value)"
      class="mt-2 block w-full px-4 py-3 text-sm border border-gray-300 rounded-lg bg-white text-gray-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#AF1F23] focus:border-[#AF1F23] appearance-none"
    >
      <option disabled value="">Select an option</option>
      <option
        v-for="option in options"
        :key="typeof option === 'object' ? option.value : option"
        :value="typeof option === 'object' ? option.value : option"
      >
        {{ typeof option === 'object' ? option.label : option }}
      </option>
    </select>
  </div>
</template>

<script setup>
defineProps({
  id: String,
  label: String,
  options: {
    type: Array,
    default: () => []
  },
  modelValue: [String, Number],
  required: Boolean
})

defineEmits(['update:modelValue'])
</script>
