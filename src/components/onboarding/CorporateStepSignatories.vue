<template>
  <div class="bg-white p-8 rounded-2xl shadow">
    <h2 class="text-xl font-semibold mb-6">Directors & Signatories</h2>

    <div
      v-for="(signatory, index) in formData.signatories"
      :key="index"
      class="mb-6 p-4 bg-gray-50 rounded-lg"
    >
      <h3 class="text-sm font-medium mb-4">
        Signatory {{ index + 1 }}
      </h3>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
       

        <InputField
          label="BVN"
          v-model="formData.signatories[index].bvn"
          required
        />

        <SelectField
          label="Role"
          :options="roleOptions"
          v-model="formData.signatories[index].role"
          required
        />
      </div>

      <div class="mt-4">
        <button
          type="button"
          @click="removeSignatory(index)"
          class="px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50"
        >
 Remove
        </button>
      </div>
    </div>

    <button
      type="button"
      @click="addSignatory"
      class="mb-6 px-4 py-2 bg-[#C6B07D] text-white rounded-lg hover:opacity-90 transition"
    >
      + Add Another Signatory
    </button>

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
import InputField from '@/components/ui/InputField.vue'
import SelectField from '@/components/ui/SelectField.vue'

const props = defineProps({
  formData: {
    type: Object,
    required: true
 }
})

const emit = defineEmits(['update', 'next', 'prev'])

/* Ensure options are objects for SelectField */
const roleOptions = [
  { value: 'Director', label: 'Director' },
  { value: 'Managing Director', label: 'Managing Director' },
  { value: 'Signatory', label: 'Signatory' },
  { value: 'Company Secretary', label: 'Company Secretary' }
]

/* Safe initialization in case signatories is missing or not an array */
if (!Array.isArray(props.formData.signatories)) {
  emit('update', {
    field: 'signatories',
    value: [{ name: '', bvn: '', role: '' }]
  })
}

const addSignatory = () => {
  const updated = [
    ...(props.formData.signatories || []),
    { name: '', bvn: '', role: '' }
  ]
  emit('update', { field: 'signatories', value: updated })
}

const removeSignatory = (index) => {
  const updated = [...props.formData.signatories]
  updated.splice(index, 1)
  emit('update', { field: 'signatories', value: updated })
}
</script>
