<template>
  <div class="space-y-2">
    <label class="text-sm font-medium text-gray-700">{{ label }}</label>
    <div>
      <input ref="fileInput" type="file" @change="onFile" :accept="accept" class="hidden" />
      <button @click="fileInput.click()" class="w-full px-4 py-3 rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 hover:border-summit-accent">
        <slot>{{ fileName || 'Click to upload' }}</slot>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const props = defineProps({ label: String, accept: { type: String, default: 'image/*,.pdf' }, modelValue: Object })
const emit = defineEmits(['update:modelValue'])
const fileInput = ref(null)
const fileName = ref(props.modelValue?.name || '')

function onFile(e){
  const f = e.target.files[0]
  if (f) {
    fileName.value = f.name
    emit('update:modelValue', f)
  }
}
</script>
