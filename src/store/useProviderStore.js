import { defineStore } from 'pinia'
import {
  createProviderProfileAPI,
  fetchAllProviderProfilesAPI,
  fetchProviderProfileByUserIdAPI,
  updateProviderProfileAPI,
  deleteProviderProfileAPI
} from '../api/provider'

export const useProviderStore = defineStore('provider', {
  state: () => ({
    profiles: [],              // All provider profiles
    currentProfile: null,      // Profile of current logged-in user
    loading: false,
    error: null
  }),

  actions: {
    async createProfile(profileData) {
      this.loading = true
      try {
        const res = await createProviderProfileAPI(profileData)
        this.currentProfile = res.data
        this.error = null
        return res.data
      } catch (err) {
        this.error = err.response?.data?.message || err.message
        throw err
      } finally {
        this.loading = false
      }
    },

    async fetchAllProfiles() {
      this.loading = true
      try {
        const res = await fetchAllProviderProfilesAPI()
        this.profiles = res.data
        this.error = null
      } catch (err) {
        this.error = err.response?.data?.message || err.message
      } finally {
        this.loading = false
      }
    },

    async fetchProfileByUserId(userID) {
      this.loading = true
      try {
        const res = await fetchProviderProfileByUserIdAPI(userID)
        this.currentProfile = res.data
        this.error = null
        return res.data
      } catch (err) {
        this.currentProfile = null
        this.error = err.response?.data?.message || err.message
        throw err
      } finally {
        this.loading = false
      }
    },

    async updateProfile(userID, updatedData) {
      this.loading = true
      try {
        const res = await updateProviderProfileAPI(userID, updatedData)
        this.currentProfile = res.data
        this.error = null
        return res.data
      } catch (err) {
        this.error = err.response?.data?.message || err.message
        throw err
      } finally {
        this.loading = false
      }
    },

    async deleteProfile(userID) {
      this.loading = true
      try {
        await deleteProviderProfileAPI(userID)
        this.currentProfile = null
        this.error = null
      } catch (err) {
        this.error = err.response?.data?.message || err.message
        throw err
      } finally {
        this.loading = false
      }
    },

    clearProfile() {
      this.currentProfile = null
    }
  }
})
