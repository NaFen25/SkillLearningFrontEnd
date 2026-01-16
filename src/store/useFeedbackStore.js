import { defineStore } from 'pinia'
import {
  createFeedbackAPI,
  fetchAllFeedbacksAPI,
  fetchFeedbackByIdAPI,
  fetchFeedbacksByUserIdAPI,
  fetchFeedbacksByCourseIdAPI,
  fetchFeedbacksByProviderIdAPI,
  updateFeedbackAPI,
  deleteFeedbackAPI
} from '../api/feedback'

export const useFeedbackStore = defineStore('feedback', {
  state: () => ({
    feedbacks: [],
    selectedFeedback: null,
    loading: false,
    error: null
  }),

  getters: {
    getAverageRatingByCourse: (state) => {
      return (courseID) => {
        const courseFeedbacks = state.feedbacks.filter(f => f.courseID === courseID && f.courseRating)
        if (courseFeedbacks.length === 0) return null
        const total = courseFeedbacks.reduce((sum, f) => sum + f.courseRating, 0)
        return (total / courseFeedbacks.length).toFixed(1)
      }
    },
    getTotalCourseRatingSum: (state) => {
      return state.feedbacks
        .filter(f => f.courseRating)
        .reduce((sum, f) => sum + f.courseRating, 0)
    }
  },

  actions: {
    async createFeedback(feedbackData) {
      try {
        this.loading = true
        const res = await createFeedbackAPI(feedbackData)
        this.feedbacks.push(res.data)
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to create feedback'
      } finally {
        this.loading = false
      }
    },

    async fetchAllFeedbacks() {
      try {
        this.loading = true
        const res = await fetchAllFeedbacksAPI()
        this.feedbacks = res.data
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to fetch feedbacks'
      } finally {
        this.loading = false
      }
    },

    async fetchFeedbackById(id) {
      try {
        this.loading = true
        const res = await fetchFeedbackByIdAPI(id)
        this.selectedFeedback = res.data
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to fetch feedback'
      } finally {
        this.loading = false
      }
    },

    async fetchFeedbacksByUserId(userID) {
      try {
        this.loading = true
        const res = await fetchFeedbacksByUserIdAPI(userID)
        this.feedbacks = res.data
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to fetch user feedbacks'
      } finally {
        this.loading = false
      }
    },

    async fetchFeedbacksByCourseId(courseID) {
      try {
        this.loading = true
        const res = await fetchFeedbacksByCourseIdAPI(courseID)
        this.feedbacks = res.data
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to fetch course feedbacks'
      } finally {
        this.loading = false
      }
    },

    async fetchFeedbacksByProviderId(providerID) {
      try {
        this.loading = true
        const res = await fetchFeedbacksByProviderIdAPI(providerID)
        this.feedbacks = res.data
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to fetch provider feedbacks'
      } finally {
        this.loading = false
      }
    },

    async updateFeedback(id, feedbackData) {
      try {
        this.loading = true
        const res = await updateFeedbackAPI(id, feedbackData)
        const index = this.feedbacks.findIndex(fb => fb.feedbackID === id)
        if (index !== -1) this.feedbacks[index] = res.data
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to update feedback'
      } finally {
        this.loading = false
      }
    },

    async deleteFeedback(id) {
      try {
        this.loading = true
        await deleteFeedbackAPI(id)
        this.feedbacks = this.feedbacks.filter(fb => fb.feedbackID !== id)
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to delete feedback'
      } finally {
        this.loading = false
      }
    },

    clearSelectedFeedback() {
      this.selectedFeedback = null
    },

    clearError() {
      this.error = null
    }
  }
})
