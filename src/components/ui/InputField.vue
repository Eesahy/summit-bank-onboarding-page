<template>
  <div class="space-y-2">
    <label class="text-sm font-medium text-gray-700">
      {{ label }}
      <!-- ✅ Use full Tailwind class string -->
      <span v-if="required" :class="primary">*</span>
    </label>
    <input
      :type="type"
      :placeholder="placeholder"
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
      class="w-full px-4 py-2.5 rounded-lg border border-gray-300
             focus:border-summit-accent focus:ring-2 focus:ring-summit-accent/20 outline-none transition-all"
    />
  </div>
</template>

<script setup>
const props = defineProps({
  label: String,
  modelValue: [String, Number],
  type: { type: String, default: 'text' },
  placeholder: String,
  required: Boolean,
  // ✅ Pass full Tailwind class string, e.g. "text-red-500"
  primary: { type: String, default: 'text-red-500' }
})

defineEmits(['update:modelValue'])
</script>
