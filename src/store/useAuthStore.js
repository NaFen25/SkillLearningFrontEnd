import { defineStore } from 'pinia'
import {
  getUsersByRoleIDAPI,
  getAllUsersAPI,
  updateUserAPI,
  deleteUserAPI,
  resetPasswordAPI,
  sendResetOTPAPI,
  verifyResetOTPAPI,
  updateMySettingsAPI,
  updatePasswordAPI
} from '../api/auth'

export const useAuthStore = defineStore('user', {
  state: () => ({
    user: null,
    token: localStorage.getItem('token') || '',
    roleID: null,
    userID: null,
    isLoggedIn: !!localStorage.getItem('token'),
    providers: [],
  }),

  actions: {
    setUserData(data) {
      this.user = data
      this.token = data.accessToken
      this.roleID = data.roleID
      this.userID = data.id
      this.isLoggedIn = true
      localStorage.setItem('token', data.accessToken)
    },

    logout() {
      this.user = null
      this.token = ''
      this.roleID = null
      this.userID = null
      this.isLoggedIn = false
      localStorage.removeItem('token')
    },

    async fetchProvidersByRoleID(roleID) {
      try {
        const response = await getUsersByRoleIDAPI(roleID)
        this.providers = response.data
        return response.data
      } catch (error) {
        console.error('Failed to fetch providers:', error)
        return []
      }
    },

    async fetchAllUsers() {
      try {
        const response = await getAllUsersAPI()
        this.providers = response.data
      } catch (err) {
        console.error('Failed to fetch all users:', err)
      }
    },

    async deleteUser(userID) {
      await deleteUserAPI(userID)
      await this.fetchAllUsers() // Refresh list
    },

    async updateUser(userID, payload) {
      await updateUserAPI(userID, payload)
      await this.fetchAllUsers() // Refresh list
    },
    async resetPassword(email, newPassword) {
      try {
        const response = await resetPasswordAPI(email, newPassword)
        return response.data // e.g., message: "Password has been reset successfully."
      } catch (error) {
        console.error('Reset password failed:', error)
        throw error.response?.data?.message || 'Password reset failed.'
      }
    },

    async sendResetOTP(email) {
      try {
        const res = await sendResetOTPAPI(email)
        return res.data // e.g., message: 'OTP sent'
      } catch (err) {
        console.error('Send OTP failed:', err)
        throw err.response?.data?.message || 'Failed to send OTP.'
      }
    },

    async verifyOTPAndResetPassword(email, otp, newPassword) {
      try {
        const res = await verifyResetOTPAPI(email, otp, newPassword)
        return res.data // e.g., message: 'Password reset successful'
      } catch (err) {
        console.error('OTP verification failed:', err)
        throw err.response?.data?.message || 'OTP verification failed.'
      }
    },

    async updateMySettings(payload, avatar) {
      try {
        const response = await updateMySettingsAPI(payload, avatar)
        this.user = { ...this.user, ...response.data.user }
        return response.message
      } catch (err) {
        console.error('Failed to update settings:', err)
        throw err.response?.data?.message || 'Update failed'
      }
    },

    async updatePassword({ email, currentPassword, newPassword }) {
      try {
        const res = await updatePasswordAPI({ email, currentPassword, newPassword });
        return res.data;
      } catch (err) {
        throw err.response?.data?.message || 'Failed to update password';
      }
    },

  },

})
