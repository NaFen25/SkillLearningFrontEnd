<template>
  <div class="min-h-screen bg-gray-50">
    <TopNavbar />
    <!-- Header -->
    <div class="bg-white border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="text-center">
          <h1 class="text-4xl font-bold text-gray-900 mb-4">Submit a Support Ticket</h1>
          <p class="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Need help? Fill out the form below and we'll get back to you as soon as possible.
          </p>
        </div>
      </div>
    </div>

    <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="bg-white rounded-xl border border-gray-200 p-6">
        <form @submit.prevent="submitTicket" class="space-y-6">
          <!-- User Type Selection -->
          <div>
            <label class="block text-lg font-medium text-gray-900 mb-2">
              Are you a Learner or a Skill Provider?
            </label>
            <div class="flex space-x-6">
              <label class="flex items-center">
                <input
                  type="radio"
                  v-model="ticket.userType"
                  value="Learner"
                  class="h-4 w-4 text-gray-700 focus:ring-gray-700 border-gray-300"
                  required
                />
                <span class="ml-2 text-gray-700">Learner</span>
              </label>
              <label class="flex items-center">
                <input
                  type="radio"
                  v-model="ticket.userType"
                  value="Skill Provider"
                  class="h-4 w-4 text-gray-700 focus:ring-gray-700 border-gray-300"
                  required
                />
                <span class="ml-2 text-gray-700">Skill Provider</span>
              </label>
            </div>
          </div>

          <!-- Subject -->
          <div>
            <label for="subject" class="block text-lg font-medium text-gray-900 mb-2">
              Subject
            </label>
            <input
              type="text"
              id="subject"
              v-model="ticket.subject"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-gray-500 focus:border-gray-500 transition-all duration-200"
              placeholder="e.g., Login issue, Course access problem, Payment query"
              required
            />
          </div>

          <!-- Description -->
          <div>
            <label for="description" class="block text-lg font-medium text-gray-900 mb-2">
              Description
            </label>
            <textarea
              id="description"
              v-model="ticket.description"
              rows="8"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-gray-500 focus:border-gray-500 transition-all duration-200"
              placeholder="Please provide a detailed description of your issue or question."
              required
            ></textarea>
            <p class="text-sm text-gray-500 mt-2">
              Minimum 20 characters ({{ ticket.description.length }}/20)
            </p>
          </div>

          <!-- Submit Button -->
          <div class="flex justify-end space-x-4 pt-4 border-t border-gray-200">
            <button
              type="submit"
              :disabled="!isFormValid"
              class="bg-black hover:bg-gray-800 text-white py-3 px-6 rounded-lg font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send class="w-5 h-5 inline mr-2" />
              Submit Ticket
            </button>
            <button
              type="button"
              @click="resetForm"
              class="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors duration-200"
            >
              Reset Form
            </button>
          </div>
        </form>

        <!-- Success Message -->
        <div v-if="submitted" class="mt-6 p-4 bg-green-50 border border-green-200 rounded-xl">
          <div class="flex items-center">
            <CheckCircle class="w-5 h-5 text-green-600 mr-2" />
            <p class="text-green-800 font-medium">
              Your support ticket has been submitted successfully! We will get back to you shortly.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import TopNavbar from "../../component/Sidebar.vue"
import { Send, CheckCircle } from 'lucide-vue-next'
import { useTicketStore } from '../../store/useTicketStore'
import { useAuthStore } from '../../store/useAuthStore'

const authStore = useAuthStore()
const ticketStore = useTicketStore()

const ticket = ref({
  userType: '',
  subject: '',
  description: '',
})

const submitted = ref(false)
const isFormValid = computed(() => {
  return ticket.value.userType !== '' &&
         ticket.value.subject.trim().length > 0 &&
         ticket.value.description.trim().length >= 20
})

const submitTicket = async () => {
  if (!isFormValid.value) return

  const ticketData = {
    userID: authStore.user.id,
    userType: ticket.value.userType,
    subject: ticket.value.subject.trim(),
    description: ticket.value.description.trim(),
    status: 'Open',
  }

  try {
    await ticketStore.createTicket(ticketData)
    submitted.value = true
    setTimeout(() => {
      resetForm()
      submitted.value = false
    }, 3000)
  } catch (err) {
    console.error('Failed to submit ticket:', err)
    alert('There was an error submitting your ticket. Please try again.')
  }
}

const resetForm = () => {
  ticket.value.userType = ''
  ticket.value.subject = ''
  ticket.value.description = ''
}
</script>

<style scoped>
/* Smooth transitions */
* {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 200ms;
}
</style>
