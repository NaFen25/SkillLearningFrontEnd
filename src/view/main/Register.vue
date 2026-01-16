<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-900 p-4">
    <div class="w-full max-w-6xl xl:max-w-7xl">
      <div class="bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div class="flex flex-col lg:flex-row min-h-[700px]">
          <!-- Left Panel - Welcome Message -->
          <div class="flex-1 bg-gradient-to-br from-gray-800 via-black to-gray-900 p-6 sm:p-8 lg:p-12 flex items-center justify-center">
            <div class="text-center max-w-sm">
              <div class="mb-8">
                <div class="w-24 h-24 mx-auto mb-6 bg-green-500/20 rounded-full flex items-center justify-center border-2 border-green-500/30">
                  <GraduationCapIcon class="w-12 h-12 text-green-400" />
                </div>
                <h2 class="text-2xl sm:text-3xl font-bold text-white mb-4">Welcome to SkillLearn</h2>
                <p class="text-gray-300 text-lg leading-relaxed mb-8">
                  Join our inclusive community designed to help unemployed individuals gain practical, job-ready skills. Learn from peers, grow with support, and unlock new opportunities—at no cost.
                </p>
              </div>
              
              <div class="space-y-4">
                <div class="flex items-center text-gray-300">
                  <CheckCircleIcon class="w-5 h-5 text-green-400 mr-3" />
                  <span class="text-sm">Access to various courses</span>
                </div>
                <div class="flex items-center text-gray-300">
                  <CheckCircleIcon class="w-5 h-5 text-green-400 mr-3" />
                  <span class="text-sm">Connect with expert skill provider</span>
                </div>
                <div class="flex items-center text-gray-300">
                  <CheckCircleIcon class="w-5 h-5 text-green-400 mr-3" />
                  <span class="text-sm">Track your learning progress</span>
                </div>
              </div>
              
              <div class="mt-8 pt-8 border-t border-gray-700">
                <p class="text-gray-400 text-sm mb-4">
                  Already have an account?
                </p>
                <router-link 
                  to="/login"
                  class="inline-block px-8 py-3 border-2 border-green-500 text-green-400 hover:bg-green-500 hover:text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105"
                >
                  Sign In
                </router-link>
              </div>
            </div>
          </div>

          <!-- Right Panel - Registration Form -->
          <div class="flex-1 bg-white p-6 sm:p-8 lg:p-12 flex items-center justify-center border-l border-gray-200">
            <div class="w-full max-w-sm">
              <div class="text-center mb-8">
                <div class="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl mb-4 shadow-lg">
                  <UserPlusIcon class="w-8 h-8 text-white" />
                </div>
                <h1 class="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Create Account</h1>
                <p class="text-gray-600">Create a free account to learn, grow, and connect with others like you.</p>
              </div>

              <!-- Error Message -->
              <div v-if="error" class="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                <p class="text-red-600 text-sm">{{ error }}</p>
              </div>

              <!-- Registration Form -->
              <form @submit.prevent="handleRegister" class="space-y-4">
                <!-- Username Field -->
                <div>
                  <label for="username" class="block text-sm font-medium text-gray-700 mb-2">
                    Username
                  </label>
                  <div class="relative">
                    <UserIcon class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      id="username"
                      v-model="form.username"
                      type="text"
                      placeholder="Your username"
                      class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                      required
                      @input="clearError"
                    />
                  </div>
                </div>

                <!-- Email Field -->
                <div>
                  <label for="email" class="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <div class="relative">
                    <MailIcon class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      id="email"
                      v-model="form.email"
                      type="email"
                      placeholder="you@example.com"
                      class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                      required
                      @input="clearError"
                    />
                  </div>
                </div>

                <!-- Password Field -->
                <div>
                  <label for="password" class="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <div class="relative">
                    <LockIcon class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      id="password"
                      v-model="form.password"
                      :type="showPassword ? 'text' : 'password'"
                      placeholder="Enter a strong password"
                      class="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                      required
                      @input="clearError"
                    />
                    <button
                      type="button"
                      @click="showPassword = !showPassword"
                      class="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      <EyeOffIcon v-if="showPassword" class="w-5 h-5" />
                      <EyeIcon v-else class="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <!-- Gender and Age Row -->
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <!-- Gender Field -->
                  <div>
                    <label for="gender" class="block text-sm font-medium text-gray-700 mb-2">
                      Gender
                    </label>
                    <div class="relative">
                      <UsersIcon class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <select
                        id="gender"
                        v-model="form.gender"
                        class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors appearance-none bg-white"
                        required
                        @change="clearError"
                      >
                        <option value="" disabled>Select gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                      </select>
                      <ChevronDownIcon class="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
                    </div>
                  </div>

                  <!-- Age Field -->
                  <div>
                    <label for="age" class="block text-sm font-medium text-gray-700 mb-2">
                      Age
                    </label>
                    <div class="relative">
                      <CalendarIcon class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        id="age"
                        v-model="form.age"
                        type="number"
                        placeholder="Your age"
                        min="13"
                        max="120"
                        class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                        required
                        @input="clearError"
                      />
                    </div>
                  </div>
                </div>

                <!-- Role Field -->
                <div>
                  <label for="role" class="block text-sm font-medium text-gray-700 mb-2">
                    Role
                  </label>
                  <div class="relative">
                    <BriefcaseIcon class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <select
                      id="role"
                      v-model="form.roleID"
                      class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors appearance-none bg-white"
                      required
                      @change="clearError"
                    >
                      <option value="" disabled>Select your role</option>
                      <option :value="3">Learner</option>
                      <option :value="2">Skill Provider</option>
                    </select>
                    <ChevronDownIcon class="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
                  </div>
                </div>

                <!-- Terms Agreement -->
                <div class="flex items-start space-x-3 pt-2">
                  <input
                    v-model="agreeToTerms"
                    type="checkbox"
                    class="w-4 h-4 mt-1 text-green-600 border-gray-300 rounded focus:ring-green-500"
                    required
                  />
                  <label class="text-sm text-gray-600 leading-relaxed">
                    I agree to the 
                    <button type="button" class="text-green-600 hover:text-green-500 underline">Terms of Service</button>
                    and 
                    <button type="button" class="text-green-600 hover:text-green-500 underline">Privacy Policy</button>
                  </label>
                </div>

                <!-- Register Button -->
                <button
                  type="submit"
                  :disabled="isLoading"
                  class="w-full py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold rounded-lg transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  <Loader2Icon v-if="isLoading" class="w-5 h-5 mr-2 animate-spin" />
                  <span v-if="isLoading">Creating account...</span>
                  <span v-else>Create Account</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../store/useAuthStore'
import { signUpAPI } from '../../api/auth'
import { 
  GraduationCapIcon, 
  UserPlusIcon,
  UserIcon,
  MailIcon, 
  LockIcon, 
  EyeIcon, 
  EyeOffIcon, 
  Loader2Icon,
  UsersIcon,
  CalendarIcon,
  BriefcaseIcon,
  ChevronDownIcon,
  CheckCircleIcon
} from 'lucide-vue-next'

const router = useRouter()
const userStore = useAuthStore()

const form = ref({
  username: '',
  email: '',
  password: '',
  gender: '',
  age: '',
  roleID: ''
})

const error = ref('')
const isLoading = ref(false)
const showPassword = ref(false)
const agreeToTerms = ref(false)

const clearError = () => {
  if (error.value) {
    error.value = ''
  }
}

const handleRegister = async () => {
  isLoading.value = true
  error.value = ''
  
  try {
    await signUpAPI(form.value)
    router.push('/login')
  } catch (err) {
    error.value = err.response?.data?.message || 'Registration failed.'
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
/* Custom focus styles for better accessibility */
input:focus, select:focus {
  box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.1);
}

/* Remove default select arrow for custom styling */
select {
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
}

/* Smooth transitions for all interactive elements */
* {
  transition-property: color, background-color, border-color, transform, box-shadow;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}

/* Responsive adjustments */
@media (max-width: 1023px) {
  .min-h-\[700px\] {
    min-height: auto;
  }
}
</style>