<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-900 p-4">
    <div class="w-full max-w-4xl lg:max-w-5xl xl:max-w-6xl">
      <div class="bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div class="flex flex-col lg:flex-row min-h-[600px]">
          <!-- Left Panel - Reset Password Form -->
          <div
            class="flex-1 bg-white p-8 sm:p-12 lg:p-16 flex items-center justify-center"
          >
            <div class="w-full max-w-sm">
              <div class="text-center mb-8">
                <div
                  class="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl mb-4 shadow-lg"
                >
                  <KeyRoundIcon class="w-8 h-8 text-white" />
                </div>
                <h1 class="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                  Reset Your Password
                </h1>
                <p class="text-gray-600">
                  Enter your email to receive a reset link
                </p>
              </div>

              <!-- Error Message -->
              <div
                v-if="error"
                class="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg"
              >
                <p class="text-red-600 text-sm">{{ error }}</p>
              </div>

              <!-- Success Message -->
              <div
                v-if="success"
                class="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg"
              >
                <p class="text-green-600 text-sm">{{ success }}</p>
              </div>

              <!-- Reset Password Form -->
              <form
                @submit.prevent="
                  step === 1 ? handleSendOTP() : handleResetPassword()
                "
                class="space-y-6"
              >
                <!-- Email Field -->
                <div v-if="step === 1">
                  <label
                    for="email"
                    class="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Email Address
                  </label>
                  <div class="relative">
                    <MailIcon
                      class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5"
                    />
                    <input
                      id="email"
                      v-model="formData.email"
                      type="email"
                      placeholder="Enter your email"
                      class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                      required
                      @input="clearMessages"
                    />
                  </div>
                </div>

                <!-- Step 2: OTP and Password Fields -->
                <div v-else>
                  <!-- OTP Field -->
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      OTP Code
                    </label>
                    <input
                      v-model="formData.otp"
                      type="text"
                      placeholder="Enter OTP"
                      class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                      required
                      @input="clearMessages"
                    />
                  </div>

                  <!-- New Password -->
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      New Password
                    </label>
                    <input
                      v-model="formData.newPassword"
                      type="password"
                      placeholder="New password"
                      class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                      required
                    />
                  </div>

                  <!-- Confirm Password -->
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      Confirm New Password
                    </label>
                    <input
                      v-model="formData.confirmPassword"
                      type="password"
                      placeholder="Confirm password"
                      class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                      required
                    />
                  </div>
                </div>

                <!-- Submit Button -->
                <button
                  type="submit"
                  :disabled="isLoading"
                  class="w-full py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold rounded-lg transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  <Loader2Icon
                    v-if="isLoading"
                    class="w-5 h-5 mr-2 animate-spin"
                  />
                  <span v-if="isLoading">
                    {{ step === 1 ? "Sending OTP..." : "Resetting..." }}
                  </span>
                  <span v-else>
                    {{ step === 1 ? "Send OTP" : "Reset Password" }}
                  </span>
                </button>
              </form>

              <div class="mt-6 text-center">
                <router-link
                  to="/login"
                  class="text-sm text-green-600 hover:text-green-500 font-medium transition-colors"
                >
                  Back to Sign In
                </router-link>
              </div>
            </div>
          </div>

          <!-- Right Panel - Information / Illustration -->
          <div
            class="flex-1 bg-gradient-to-br from-gray-800 via-black to-gray-900 p-8 sm:p-12 lg:p-16 flex items-center justify-center text-white"
          >
            <div class="text-center max-w-sm">
              <div class="mb-8">
                <div
                  class="w-24 h-24 mx-auto mb-6 bg-green-500/20 rounded-full flex items-center justify-center border-2 border-green-500/30"
                >
                  <MailOpenIcon class="w-12 h-12 text-green-400" />
                </div>
                <h2 class="text-2xl sm:text-3xl font-bold mb-4">
                  Forgot Your Password?
                </h2>
                <p class="text-gray-300 text-lg leading-relaxed mb-8">
                  No worries! We'll send you an email with instructions to reset
                  your password quickly and securely.
                </p>
              </div>
              <div class="mt-8 pt-8 border-t border-gray-700">
                <p class="text-gray-400 text-sm">
                  Didn't receive the email? Check your spam folder or try again.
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
import { ref } from "vue";
import { useAuthStore } from "../../store/useAuthStore";
import {
  MailIcon,
  Loader2Icon,
  KeyRoundIcon,
  MailOpenIcon,
} from "lucide-vue-next";

const authStore = useAuthStore();

const step = ref(1); // 1 = email input, 2 = OTP + new password
const isLoading = ref(false);
const error = ref("");
const success = ref("");

const formData = ref({
  email: "",
  otp: "",
  newPassword: "",
  confirmPassword: "",
});

const clearMessages = () => {
  error.value = "";
  success.value = "";
};

const handleSendOTP = async () => {
  isLoading.value = true;
  clearMessages();

  try {
    await authStore.sendResetOTP(formData.value.email);
    success.value = "OTP sent to your email address.";
    step.value = 2;
  } catch (err) {
    error.value = err;
  } finally {
    isLoading.value = false;
  }
};

const handleResetPassword = async () => {
  clearMessages();

  if (formData.value.newPassword !== formData.value.confirmPassword) {
    error.value = "Passwords do not match.";
    return;
  }

  isLoading.value = true;
  try {
    await authStore.verifyOTPAndResetPassword(
      formData.value.email,
      formData.value.otp,
      formData.value.newPassword
    );
    success.value =
      "Your password has been reset successfully. You may now log in.";
    step.value = 1;
    formData.value.email = "";
    formData.value.otp = "";
    formData.value.newPassword = "";
    formData.value.confirmPassword = "";
  } catch (err) {
    error.value = err;
  } finally {
    isLoading.value = false;
  }
};
</script>

<style scoped>
/* Custom focus styles for better accessibility */
input:focus {
  box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.1); /* green-500 with opacity */
}

/* Smooth transitions for all interactive elements */
* {
  transition-property: color, background-color, border-color, transform,
    box-shadow;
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
