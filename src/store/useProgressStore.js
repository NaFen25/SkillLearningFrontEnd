import { defineStore } from 'pinia'
import {
  markLessonAsCompletedAPI,
  getProgressByEnrollmentAPI,
  getProgressPercentageAPI,
  resetEnrollmentProgressAPI,
  createOrUpdateLessonProgressAPI,
} from '../api/progress'

export const useProgressStore = defineStore('progress', {
  state: () => ({
    progress: [],
    currentProgress: [], // Each item: { progressID, enrollmentID, courseID, lessonID, status, completedAt }
    percentage: 0,
    loading: false,
    error: null
  }),

  actions: {
    async fetchProgressByEnrollment(enrollmentID) {
  this.loading = true;
  try {
    const res = await getProgressByEnrollmentAPI(enrollmentID);

    res.data.forEach((incomingItem) => {
      const index = this.progress.findIndex(
        (existing) => existing.progressID === incomingItem.progressID
      );

      if (index === -1) {
        // ✅ New item — add to progress array
        this.progress.push(incomingItem);
      } else if (this.progress[index].status !== incomingItem.status) {
        // 🔁 Existing item but status changed — replace it
        this.progress[index] = incomingItem;
      }
      // ❌ If status is the same, do nothing
    });

    this.error = null;
  } catch (err) {
    this.error = err.response?.data?.message || err.message;
  } finally {
    this.loading = false;
  }
},



    async fetchProgressByEnroll(enrollmentID) {
      this.loading = true
      try {
        const res = await getProgressByEnrollmentAPI(enrollmentID)
        this.currentProgress = res.data;
        this.error = null
      } catch (err) {
        this.error = err.response?.data?.message || err.message
      } finally {
        this.loading = false
      }
    },

    async fetchProgressPercentage(enrollmentID, courseID) {
      try {
        const res = await getProgressPercentageAPI(enrollmentID, courseID)
        this.percentage = res.data.percentage || 0
      } catch (err) {
        console.error('Failed to fetch progress percentage:', err)
      }
    },

    async markLessonCompleted(enrollmentID, courseID, lessonID) {
      try {
        const res = await markLessonAsCompletedAPI({ enrollmentID, courseID, lessonID })
        this.progress.push(res.data) // Optionally refresh all instead
        await this.fetchProgressByEnrollment(enrollmentID)
      } catch (err) {
        console.error('Failed to mark lesson as complete:', err)
      }
    },

    async resetProgress(enrollmentID) {
      try {
        await resetEnrollmentProgressAPI(enrollmentID)
        this.progress = []
        this.percentage = 0
      } catch (err) {
        console.error('Failed to reset progress:', err)
      }
    },
    async initLessonProgress(enrollmentID, courseID, lessonID, status = "not started") {
      try {
        const res = await createOrUpdateLessonProgressAPI({ enrollmentID, courseID, lessonID, status })
        this.progress.push(res.data.progress)
      } catch (err) {
        console.error('Failed to initialize lesson progress:', err)
      }
    }
  }
})
