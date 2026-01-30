Create this in component. NewsletterModal.vue                                                                                                                                                                                              <template>
  <div
    v-if="isOpen"
    class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
  >
    <div class="bg-white rounded-lg shadow-lg w-96 p-6">
      <h2 class="text-xl font-bold mb-4 text-summit-primary">Subscribe to our Newsletter</h2>
      <p class="text-gray-600 mb-4">Stay updated with Summit Bank news and offers.</p>
     
      <form @submit.prevent="subscribe">
        <input
          type="email"
          v-model="email"
          placeholder="Enter your email"
          class="w-full border rounded px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-summit-accent"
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
        @click="close"
        class="mt-4 text-gray-500 hover:text-gray-700 text-sm"
      >
        Close
      </button>
    </div>
  </div>
</template>
 
<script setup>
import { ref } from 'vue'
 
const props = defineProps({
  isOpen: Boolean,
})
 
const emit = defineEmits(['close'])
 
const email = ref('')
 
function subscribe() {
  alert(`Subscribed with: ${email.value}`)
  emit('close')
}
 
function close() {
  emit('close')
}
</script>
 
 