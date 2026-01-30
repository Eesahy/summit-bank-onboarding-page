<template>
  <div class="bg-white p-8 rounded-2xl shadow">
    <h2 class="text-xl font-semibold mb-6">Company Information</h2>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      

      <InputField
        label="RC Number"
        :model-value="formData.rcNumber"
        placeholder="e.g. RC123456"
        required
        @update:model-value="updateField('rcNumber', $event)"
      />

      <InputField
        label="Tax Identification Number (TIN)"
        :model-value="formData.taxId"
        required
        @update:model-value="updateField('taxId', $event)"
      />

      <SelectField
        label="Industry"
        :model-value="formData.industry"
        :options="industries"
        required
        @update:model-value="updateField('industry', $event)"
      />
    </div>

    <div class="flex justify-end mt-8">
     

      <button
        @click="emit('next')"
        class="px-6 py-3 bg-[#AF1F23] text-white rounded-lg hover:opacity-90 transition"
      >
        Continue
      </button>
    </div>
  </div>
</template>

<script setup>
import InputField from '@/components/ui/InputField.vue'
import SelectField from '@/components/ui/SelectField.vue'

defineProps({
  formData: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['update', 'next', 'prev'])

const industries = [
  'Technology',
  'Finance',
  'Manufacturing',
  'Retail',
  'Services',
  'Agriculture'
]

const updateField = (field, value) => {
  emit('update', { field, value })
}
</script>
