<template>
  <div class="bg-white p-8 rounded-2xl shadow">
    <h2 class="text-xl font-semibold mb-6">Personal Information</h2>

    <div class="space-y-6">
      <!-- BVN & ID Type -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <InputField
          label="BVN"
          v-model="formData.bvn"
          placeholder="Enter 11-digit BVN"
          maxlength="11"
          required
        />

        <SelectField
          label="ID Type"
          :options="idOptions"
          v-model="formData.idType"
          required
        />

        <FileUpload
          label="Upload ID Document"
          prompt="Click to upload"
          @change="onFileUpload"
        />
      </div>

      <!-- Address -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <InputField
          label="Street Address"
          v-model="formData.address"
          required
        />

        <InputField
          label="City"
 v-model="formData.city"
          required
        />

        <SelectField
          label="State"
          :options="stateOptions"
          v-model="formData.state"
          required
        />
      </div>

      <!-- Contact -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField
          label="Email Address"
          v-model="formData.email"
          type="email"
          required
        />

        <InputField
          label="Phone Number"
          v-model="formData.phone"
          type="text"
          required
        />
      </div>
    </div>

    <div class="flex justify-between mt-8">
      <button
        @click="$emit('prev')"
        class="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
      >
        Back
      </button>

      <button
        @click="$emit('next')"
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
import FileUpload from '@/components/ui/FileUpload.vue'

const props = defineProps({
  formData: Object
})

defineEmits(['next', 'prev'])

const idOptions = [
  { value: 'national_id', label: 'National ID' },
  { value: 'passport', label: 'International Passport' },
  { value: 'driver_license', label: 'Driver License' },
  { value: 'voter_card', label: 'Voter Card' }
]

const stateOptions = [
  { value: 'lagos', label: 'Lagos' },
  { value: 'abuja', label: 'Abuja' },
  { value: 'kano', label: 'Kano' }
]

function onFileUpload(file) {
  props.formData.idFile = file
}
</script>
