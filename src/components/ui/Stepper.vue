<template>
  <div class="w-full flex items-center justify-between mb-12">
    <div
      v-for="(step, index) in steps"
      :key="index"
      class="flex-1 flex items-center"
    >
      <!-- Step Circle -->
      <div class="flex items-center">
        <div
          class="w-10 h-10 flex items-center justify-center rounded-full font-semibold text-sm transition-all"
          :class="stepCircleClass(index)"
        >
          {{ index + 1 }}
        </div>

        <!-- Step Label -->
        <span
          class="ml-3 text-sm font-medium hidden md:block"
          :class="stepLabelClass(index)"
        >
          {{ step }}
        </span>
      </div>

      <!-- Connector -->
      <div
        v-if="index < steps.length - 1"
        class="flex-1 h-[2px] mx-4 transition-all"
        :class="connectorClass(index)"
      />
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  steps: {
    type: Array,
    required: true
},
  currentStep: {
    type: Number,
    required: true
  }
})

const stepCircleClass = (index) => {
  if (index < props.currentStep) {
    return 'bg-[#AF1F23] text-white'
  }
  if (index === props.currentStep) {
    return 'bg-white border-2 border-[#AF1F23] text-[#AF1F23]'
  }
  return 'bg-gray-200 text-gray-500'
}

const stepLabelClass = (index) => {
  return index <= props.currentStep ? 'text-gray-800' : 'text-gray-400'
}

const connectorClass = (index) => {
  return index < props.currentStep ? 'bg-[#AF1F23]' : 'bg-gray-200'
}
</script>
