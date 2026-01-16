<template>
  <div class="min-h-screen bg-gray-50">
    <TopNavbar />
    <!-- Header -->
    <div class="bg-white border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="text-center">
          <h1 class="text-4xl font-bold text-gray-900 mb-4">Account Settings</h1>
          <p class="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Manage your profile and change your password.
          </p>
        </div>
      </div>
    </div>
    <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div class="bg-white rounded-xl shadow p-6 space-y-8 border border-gray-200">
        <!-- Profile Section -->
        <form @submit.prevent="handleSaveProfile" class="space-y-6">
          <div>
            <h2 class="text-xl font-semibold text-gray-900 mb-4">Profile Information</h2>
            <div class="space-y-4">
              <!-- Avatar Section -->
              <div class="flex flex-col items-center mb-6">
                <img
                  :src="avatarPreview || '/placeholder.svg?height=100&width=100'"
                  alt="User Avatar"
                  class="w-24 h-24 rounded-full object-cover border-2 border-gray-300 shadow-sm mb-4"
                />
                <label for="avatar-upload" class="block text-sm font-medium text-gray-700 mb-2">Upload Avatar</label>
                <input
                  type="file"
                  id="avatar-upload"
                  ref="avatarInput"
                  @change="handleAvatarChange"
                  accept="image/*"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500 transition-all duration-200 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200"
                />
                <button
                  v-if="profile.avatarFile || profile.avatar"
                  type="button"
                  @click="clearAvatar"
                  class="mt-2 text-sm text-red-600 hover:text-red-800"
                >
                  Clear Avatar
                </button>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700">Full Name</label>
                <input
                  type="text"
                  v-model="profile.username"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500 transition-all duration-200"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700">Email</label>
                <input
                  type="email"
                  v-model="profile.email"
                  disabled
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-500 cursor-not-allowed"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700">Gender</label>
                <select
                  v-model="profile.gender"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500 transition-all duration-200"
                >
                  <option value="">Select</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700">Age</label>
                <input
                  type="number"
                  v-model="profile.age"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500 transition-all duration-200"
                />
              </div>
            </div>
          </div>
          <div class="flex justify-end">
            <button
              type="submit"
              class="px-6 py-3 bg-black hover:bg-green-600 text-white rounded-lg font-medium transition-colors duration-200"
            >
              Save Profile
            </button>
          </div>
        </form>
        <!-- Password Section -->
        <form @submit.prevent="handleChangePassword" class="space-y-6 border-t pt-6 border-gray-200">
          <div>
            <h2 class="text-xl font-semibold text-gray-900 mb-4">Change Password</h2>
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700">Current Password</label>
                <input
                  type="password"
                  v-model="password.current"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500 transition-all duration-200"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700">New Password</label>
                <input
                  type="password"
                  v-model="password.new"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500 transition-all duration-200"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700">Confirm New Password</label>
                <input
                  type="password"
                  v-model="password.confirm"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500 transition-all duration-200"
                />
              </div>
            </div>
          </div>
          <div class="flex justify-end">
            <button
              type="submit"
              class="px-6 py-3 bg-black hover:bg-green-600 text-white rounded-lg font-medium transition-colors duration-200"
            >
              Update Password
            </button>
          </div>
        </form>
        <!-- Feedback Message -->
        <div v-if="message" :class="['p-4 rounded-lg', messageType === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200']">
          {{ message }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useAuthStore } from '../../store/useAuthStore'
import TopNavbar from '../../component/Sidebar.vue'

const authStore = useAuthStore()

const profile = ref({ username: '', email: '', gender: '', age: '', avatar: '' })
const password = ref({ current: '', new: '', confirm: '' })
const message = ref('')
const messageType = ref('')

const avatarInput = ref(null) // Ref for the file input element
const avatarPreview = ref('') // To store the URL for image preview

onMounted(() => {
  profile.value.username = authStore.user?.username || ''
  profile.value.email = authStore.user?.email || ''
  profile.value.gender = authStore.user?.gender || ''
  profile.value.age = authStore.user?.age || ''
  profile.value.avatar = authStore.user?.avatar || '' // This will be the initial URL if one exists
  avatarPreview.value = authStore.user?.avatar || '' // Set initial preview
    avatarPreview.value = authStore.user?.avatar
    ? `http://localhost:5000/upload/avatar/${authStore.user.avatar}`
    : ''

})

const handleAvatarChange = (event) => {
  const file = event.target.files[0]
  if (file) {
    profile.value.avatarFile = file // Store the File object
    avatarPreview.value = URL.createObjectURL(file) // Create a URL for preview
  } else {
    profile.value.avatarFile = null
    avatarPreview.value = profile.value.avatar || '' // Revert to existing avatar or empty
  }
}

const clearAvatar = () => {
  profile.value.avatarFile = null
  profile.value.avatar = '' // Clear the stored URL as well
  avatarPreview.value = ''
  if (avatarInput.value) {
    avatarInput.value.value = '' // Clear the file input
  }
}

const handleSaveProfile = async () => {
  try {
    // In a real application, you would upload profile.value.avatarFile to your backend storage
    // and then get the URL back to save in profile.avatar.
    // For this example, we'll just log the file and proceed with other profile data.
    if (profile.value.avatarFile) {
      console.log('Avatar file selected:', profile.value.avatarFile)
      // Simulate upload and get a new URL
      // const uploadedAvatarUrl = await uploadFile(profile.value.avatarFile);
      // profile.value.avatar = uploadedAvatarUrl;
    } else if (profile.value.avatar === '') {
      // If avatar was cleared, ensure it's set to null/empty string in backend
      console.log('Avatar cleared.')
    }

    await authStore.updateMySettings({
      username: profile.value.username,
      email: profile.value.email,
      gender: profile.value.gender,
      age: profile.value.age, // This will be the new URL if uploaded, or existing URL, or empty string
      userID: authStore.userID
    }, profile.value.avatarFile)
    message.value = 'Profile updated successfully.'
    messageType.value = 'success'
  } catch (err) {
    message.value = err.response?.data?.message || 'Failed to update profile.'
    messageType.value = 'error'
  }
}

const handleChangePassword = async () => {
  if (password.value.new !== password.value.confirm) {
    message.value = 'New passwords do not match.'
    messageType.value = 'error'
    return
  }
  try {
    await authStore.updatePassword({
      email: authStore.user.email,
      currentPassword: password.value.current,
      newPassword: password.value.new
    })
    message.value = 'Password changed successfully.'
    messageType.value = 'success'
    password.value = { current: '', new: '', confirm: '' }
  } catch (err) {
    message.value = err.response?.data?.message || 'Failed to change password.'
    messageType.value = 'error'
  }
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
