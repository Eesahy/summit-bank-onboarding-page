<template>
  <div class="bg-white p-8 rounded-2xl shadow">
    <h2 class="text-xl font-semibold mb-6">Review & Submit</h2>

    <ul class="space-y-2 text-sm text-gray-700">
      <!-- Personal Info -->
      <li>
        <strong>Email:</strong> {{ formData.email }}
        <button
          @click="showEmailModal = true"
          class="ml-3 text-xs text-[#AF1F23] underline"
        >
          Change
        </button>
      </li>
      <li>
        <strong>Phone:</strong> {{ formData.phone }}
        <button
          @click="showPhoneModal = true"
          class="ml-3 text-xs text-[#AF1F23] underline"
        >
          Change
        </button>
      </li>

      <!-- BVN & Verification -->
      <li><strong>BVN:</strong> {{ formData.bvn }}</li>
      <li><strong>ID Type:</strong> {{ formData.idType }}</li>
      <li>
        <strong>ID Document:</strong>
        <span v-if="formData.idFile">{{ formData.idFile.name }}</span>
        <span v-else class="text-gray-400">No file uploaded</span>
      </li>

      <!-- Address -->
<li><strong>Street Address:</strong> {{ formData.address }}</li>
      <li><strong>City:</strong> {{ formData.city }}</li>
      <li><strong>State:</strong> {{ formData.state }}</li>
    </ul>

    <div class="flex justify-between mt-8">
      <button
        @click="$emit('prev')"
        class="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
      >
        Back
      </button>

      <button
        @click="() => { $emit('submit'); $emit('next') }"
        class="px-6 py-3 bg-gradient-to-r from-[#AF1F23] to-[#8a1a1e] text-white rounded-lg hover:opacity-90 transition"
      >
        Submit Application
      </button>
    </div>

    <!-- Email Modal -->
    <div v-if="showEmailModal" class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
      <div class="bg-white p-6 rounded-lg shadow-lg w-96">
        <h3 class="text-lg font-semibold mb-4">Change Email</h3>
        <input
          v-model="tempEmail"
          type="email"
          placeholder="Enter new email"
          class="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4"
        />
        <div class="flex justify-end gap-3">
          <button @click="showEmailModal = false" class="px-4 py-2 border rounded-lg">Cancel</button>
          <button @click="updateEmail" class="px-4 py-2 bg-[#AF1F23] text-white rounded-lg">Save</button>
        </div>
      </div>
    </div>

<!-- Phone Modal -->
    <div v-if="showPhoneModal" class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
      <div class="bg-white p-6 rounded-lg shadow-lg w-96">
        <h3 class="text-lg font-semibold mb-4">Change Phone Number</h3>
        <input
          v-model="tempPhone"
          type="text"
          placeholder="Enter new phone number"
          class="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4"
        />
        <div class="flex justify-end gap-3">
          <button @click="showPhoneModal = false" class="px-4 py-2 border rounded-lg">Cancel</button>
          <button @click="updatePhone" class="px-4 py-2 bg-[#AF1F23] text-white rounded-lg">Save</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({ formData: Object })
defineEmits(['prev', 'submit', 'next', 'update'])

const showEmailModal = ref(false)
const showPhoneModal = ref(false)

const tempEmail = ref(props.formData.email)
const tempPhone = ref(props.formData.phone)

function updateEmail() {
  props.formData.email = tempEmail.value
  showEmailModal.value = false
}

function updatePhone() {
  props.formData.phone = tempPhone.value
  showPhoneModal.value = false
}
</script>