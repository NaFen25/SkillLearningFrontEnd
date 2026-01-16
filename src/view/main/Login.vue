<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-900 p-4">
    <div class="w-full max-w-4xl lg:max-w-5xl xl:max-w-6xl">
      <div class="bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div class="flex flex-col lg:flex-row min-h-[600px]">
          <!-- Left Panel - Login Form -->
          <div class="flex-1 bg-white p-8 sm:p-12 lg:p-16 flex items-center justify-center">
            <div class="w-full max-w-sm">
              <div class="text-center mb-8">
                <div class="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl mb-4 shadow-lg">
                  <GraduationCapIcon class="w-8 h-8 text-white" />
                </div>
                <h1 class="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
                <p class="text-gray-600">Sign in to your account</p>
              </div>

              <!-- Error Message -->
              <div v-if="error" class="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                <p class="text-red-600 text-sm">{{ error }}</p>
              </div>

              <!-- Login Form -->
              <form @submit.prevent="handleLogin" class="space-y-6">
                <!-- Email Field -->
                <div>
                  <label for="email" class="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <div class="relative">
                    <MailIcon class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      id="email"
                      v-model="formData.email"
                      type="email"
                      placeholder="Enter your email"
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
                      v-model="formData.password"
                      :type="showPassword ? 'text' : 'password'"
                      placeholder="Enter your password"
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

                <!-- Remember Me & Forgot Password -->
                <div class="flex items-center justify-between">
                  <label class="flex items-center">
                    <input
                      v-model="rememberMe"
                      type="checkbox"
                      class="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                    />
                    <span class="ml-2 text-sm text-gray-600">Remember me</span>
                  </label>
                  <button
                    type="button"
                    @click="toResetPassword()"
                    class="text-sm text-green-600 hover:text-green-500 font-medium transition-colors"
                  >
                    Forgot password?
                  </button>
                </div>

                <!-- Login Button -->
                <button
                  type="submit"
                  :disabled="isLoading"
                  class="w-full py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold rounded-lg transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  <Loader2Icon v-if="isLoading" class="w-5 h-5 mr-2 animate-spin" />
                  <span v-if="isLoading">Signing in...</span>
                  <span v-else>Sign In</span>
                </button>
              </form>
            </div>
          </div>

          <!-- Right Panel - Sign Up Prompt -->
          <div class="flex-1 bg-gradient-to-br from-gray-800 via-black to-gray-900 p-8 sm:p-12 lg:p-16 flex items-center justify-center text-white">
            <div class="text-center max-w-sm">
              <div class="mb-8">
                <div class="w-24 h-24 mx-auto mb-6 bg-green-500/20 rounded-full flex items-center justify-center border-2 border-green-500/30">
                  <UserPlusIcon class="w-12 h-12 text-green-400" />
                </div>
                <h2 class="text-2xl sm:text-3xl font-bold mb-4">New Here?</h2>
                <p class="text-gray-300 text-lg leading-relaxed mb-8">
                  Join our community and start your learning journey today. Create an account to access all features.
                </p>
              </div>
              
              <button
                @click="handleSignUp"
                class="px-8 py-3 border-2 border-green-500 text-green-400 hover:bg-green-500 hover:text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Create Account
              </button>
              
              <div class="mt-8 pt-8 border-t border-gray-700">
                <p class="text-gray-400 text-sm">
                  Already have an account? You're in the right place!
                </p>
              </div>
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
import { useAuthStore  } from '../../store/useAuthStore'
import { signInAPI } from '../../api/auth'

import { 
  GraduationCapIcon, 
  MailIcon, 
  LockIcon, 
  EyeIcon, 
  EyeOffIcon, 
  Loader2Icon,
  UserPlusIcon
} from 'lucide-vue-next'

const router = useRouter()
const userStore = useAuthStore()

const formData = ref({
  email: '',
  password: ''
})

const showPassword = ref(false)
const isLoading = ref(false)
const error = ref('')
const rememberMe = ref(false)

const clearError = () => {
  if (error.value) {
    error.value = ''
  }
}

const handleLogin = async () => {
  isLoading.value = true
  error.value = ''

  try {
    const res = await signInAPI(formData.value)
    userStore.setUserData(res.data) // save to Pinia store
     if (res.data.roleID === 1) {
      router.push('/admin/managecourse')
      return;
     } else if (res.data.roleID === 2) {
      router.push('/provider/managecontent')
      return;
    } else if (res.data.roleID === 3) {
      router.push('/learner/explore')
      return;
    }
    router.push('/dashboard') // navigate after login
  } catch (err) {
    error.value = err.response?.data?.message || 'Login failed. Please try again.'
  } finally {
    isLoading.value = false
  }
}

const handleSignUp = () => {
  router.push('/register')
}

const toResetPassword = () => {
  router.push({
    name: 'ResetPassword',
  });
};
</script>

<style scoped>
/* Custom focus styles for better accessibility */
input:focus {
  box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.1);
}

/* Smooth transitions for all interactive elements */
* {
  transition-property: color, background-color, border-color, transform, box-shadow;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}

/* Responsive adjustments */
@media (max-width: 1023px) {
  .min-h-\[600px\] {
    min-height: auto;
  }
}
</style>