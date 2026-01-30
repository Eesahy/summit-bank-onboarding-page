<template>
  <div class="bg-white p-8 rounded-2xl shadow">
    <h2 class="text-xl font-semibold mb-6">Corporate Documents</h2>

    <!-- Default Documents -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <FileUpload
        label="Certificate of Incorporation (CAC)"
        @change="handleUpload('cacCertificate', $event)"
      />

      <FileUpload
        label="Memorandum & Articles of Association"
        @change="handleUpload('memorandum', $event)"
      />

      <FileUpload
        label="Board Resolution"
        @change="handleUpload('boardResolution', $event)"
      />

      <FileUpload
        label="Tax Clearance Certificate"
        @change="handleUpload('taxClearance', $event)"
      />
    </div>

    <!-- Dynamic Extra Documents -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
      <div
        v-for="(doc, index) in extraDocuments"
        :key="index"
      >
        <FileUpload
          :label="doc.label"
          @change="handleUpload(doc.field, $event)"
        />
      </div>
    </div>
<!-- Add Document Button -->
    <div class="mt-6">
      <button
        type="button"
        @click="addDocument"
        class="px-4 py-2 text-sm bg-[#C6B07D] text-white rounded-lg hover:opacity-90 transition"
      >
        + Add Document
      </button>
    </div>

    <!-- Navigation -->
    <div class="flex justify-between mt-8">
      <button
        @click="emit('prev')"
        class="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
      >
        Back
      </button>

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
import { ref } from 'vue'
import FileUpload from '@/components/ui/FileUpload.vue'

defineProps({
  formData: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['update', 'next', 'prev'])

const extraDocuments = ref([])

const handleUpload = (field, event) => {
  const file = event.target.files[0]
  if (!file) return

  emit('update', {
    field,
    value: file
  })
}

const addDocument = () => {
  const index = extraDocuments.value.length + 1
  const field = `extraDocument${index}`
  extraDocuments.value.push({
    label: `Additional Document ${index}`,
    field
  })
}
</script>
