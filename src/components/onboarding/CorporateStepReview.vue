<template>
  <div class="bg-white p-8 rounded-2xl shadow">
    <h2 class="text-xl font-semibold mb-6">Review & Submit</h2>

    <!-- Completion Status -->
    <div class="mb-6 p-4 bg-yellow-50 border border-red-200 rounded-lg">
      <p class="text-red-700 text-sm font-medium">
        Please review the information below before submitting.
      </p>
    </div>

    <!-- Company Summary -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm mb-6">
      <div><strong>Company Name:</strong> {{ formData.companyName }}</div>
      <div><strong>RC Number:</strong> {{ formData.rcNumber }}</div>
      <div><strong>TIN:</strong> {{ formData.taxId }}</div>
      <div><strong>Industry:</strong> {{ formData.industry }}</div>
      <div>
        <strong>Signatories:</strong> {{ formData.signatories.length }}
      </div>
    </div>

    <!-- Declaration -->
    <div class="flex items-start gap-2 mb-6">
      <input
        type="checkbox"
        id="confirm"
        v-model="confirmed"
        class="mt-1"
      />
      <label for="confirm" class="text-sm text-gray-600">
        I confirm that the information provided is accurate and I agree to
        Summit Bank’s Terms & Conditions.
      </label>
    </div>

    <!-- Actions -->
    <div class="flex justify-between">
      <button
@click="$emit('prev')"
        class="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
      >
        Back
      </button>

      <!-- ✅ Submit now emits both 'submit' and 'next' -->
      <button
        :disabled="!confirmed"
        @click="() => { $emit('submit'); $emit('next') }"
        class="px-6 py-3 bg-[#AF1F23] text-white rounded-lg disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 transition"
      >
        Submit Application
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  formData: {
    type: Object,
    required: true
  }
})

defineEmits(['prev', 'submit', 'next'])

const confirmed = ref(false)
</script>
