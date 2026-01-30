<template>
  <div class="min-h-screen bg-gray-100 py-10">
    <div class="max-w-5xl mx-auto px-4">

      <!-- Header -->
      <div class="mb-8 text-center">
        <h1 class="text-3xl font-bold text-gray-800">
          Summit Bank Digital Onboarding
        </h1>
        <p class="text-gray-500 mt-2">
          {{ accountType === 'retail' ? 'Personal Account' : 'Corporate Account' }}
        </p>
      </div>

      <!-- Account Type Switch -->
      <div class="flex justify-center gap-4 mb-8">
        <button
          @click="switchAccountType('retail')"
          :class="accountType === 'retail' ? activeTab : inactiveTab"
        >
          Individual
        </button>
        <button
          @click="openCorporate"
          :class="accountType === 'corporate' ? activeTab : inactiveTab"
        >
          Corporate
        </button>
      </div>

      <!-- Stepper -->
      <Stepper
        :steps="currentSteps.map(step => step.label)"
        :current-step="currentStep"
        class="mb-8"
      />

      <!-- Step Content -->
      <component
        :is="currentComponent"
        :formData="formData"
        @update="handleUpdate"
        @next="nextStep"
        @prev="prevStep"
        @submit="submitApplication"
      />
    </div>

    <!-- Newsletter Modal -->
<div
  v-if="showModal"
  class="fixed top-4 right-4 z-50"
>
  <div class="bg-white rounded-lg shadow-lg w-80 p-6">
    <h2 class="text-lg font-bold mb-3 text-summit-primary">Subscribe</h2>
    <p class="text-gray-600 mb-4">Stay updated with Summit Bank news and offers.</p>

    <form @submit.prevent="subscribe">
      <input
        type="email"
        v-model="newsletterEmail"
        placeholder="Enter your email"
        class="w-full border rounded px-3 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-summit-accent"
        required
      />
      <button
        type="submit"
        class="w-full bg-summit-primary text-white py-2 rounded hover:bg-summit-accent transition"
      >
        Subscribe
      </button>
    </form>

    <button
      @click="closeModal"
      class="mt-3 text-gray-500 hover:text-gray-700 text-sm"
    >
      Close
    </button>
  </div>
</div>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import Stepper from '@/components/ui/Stepper.vue'

/* Retail Steps */
import RetailStepPersonal from '@/components/onboarding/RetailStepPersonal.vue'
import RetailStepReview from '@/components/onboarding/RetailStepReview.vue'
import SuccessStep from '@/components/onboarding/SuccessStep.vue'

/* Corporate Steps */
import CorporateStepCompany from '@/components/onboarding/CorporateStepCompany.vue'
import CorporateStepSignatories from '@/components/onboarding/CorporateStepSignatories.vue'
import CorporateStepDocuments from '@/components/onboarding/CorporateStepDocuments.vue'
import CorporateStepReview from '@/components/onboarding/CorporateStepReview.vue'

/* -----------------------------
   STATE
------------------------------ */
const accountType = ref('retail')
const currentStep = ref(0)
const showModal = ref(false)
const newsletterEmail = ref('')

const formData = ref({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  bvn: '',
  idType: '',
  address: '',
  city: '',
  state: '',
  companyName: '',
  rcNumber: '',
  taxId: '',
  industry: '',
  signatories: [{ name: '', bvn: '', role: '' }],
  cacCertificate: null,
  memorandum: null,
  boardResolution: null,
  taxClearance: null
})

/* -----------------------------
   STEP DEFINITIONS
------------------------------ */
const retailSteps = [
  { label: 'Personal Information', component: RetailStepPersonal },
  { label: 'Review', component: RetailStepReview },
  { label: 'Success', component: SuccessStep }
]

const corporateSteps = [
  { label: 'Company Info', component: CorporateStepCompany },
  { label: 'Signatories', component: CorporateStepSignatories },
  { label: 'Documents', component: CorporateStepDocuments },
  { label: 'Review', component: CorporateStepReview },
  { label: 'Success', component: SuccessStep }
]

const currentSteps = computed(() =>
  accountType.value === 'retail' ? retailSteps : corporateSteps
)

const currentComponent = computed(() =>
  currentSteps.value[currentStep.value].component
)

/* -----------------------------
   HANDLERS
------------------------------ */
const handleUpdate = ({ field, value }) => {
  formData.value[field] = value
}

const nextStep = () => {
  if (currentStep.value < currentSteps.value.length - 1) {
    currentStep.value++
  }
}

const prevStep = () => {
  if (currentStep.value > 0) {
    currentStep.value--
  }
}

const switchAccountType = (type) => {
  accountType.value = type
  currentStep.value = 0
}

const openCorporate = () => {
  accountType.value = 'corporate'
  currentStep.value = 0
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
}

const subscribe = () => {
  alert(`Subscribed with: ${newsletterEmail.value}`)
  newsletterEmail.value = ''
  closeModal()
}

/* -----------------------------
   STYLES
------------------------------ */
const activeTab =
  'px-6 py-3 bg-[#AF1F23] text-white rounded-lg shadow'

const inactiveTab =
  'px-6 py-3 bg-white border rounded-lg text-gray-600 hover:bg-gray-50'
</script>
