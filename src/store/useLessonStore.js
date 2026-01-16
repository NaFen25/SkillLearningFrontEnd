import { defineStore } from 'pinia'
import {
  fetchLessonsByCourseAPI,
  createLessonAPI,
  updateLessonAPI,
  deleteLessonAPI
} from '../api/lesson'

export const useLessonStore = defineStore('lesson', {
  state: () => ({
    lessons: [],
    loading: false,
    error: null
  }),

  actions: {
    async fetchLessonsByCourse(courseID) {
      this.loading = true
      try {
        const res = await fetchLessonsByCourseAPI(courseID)
        this.lessons = res.data
        this.error = null
      } catch (err) {
        this.error = err.response?.data?.message || err.message
      } finally {
        this.loading = false
      }
    },

    async createLesson(data) {
      try {
        const res = await createLessonAPI(data)
        this.lessons.push(res.data)
      } catch (err) {
        console.error('Create lesson failed:', err)
      }
    },

    async updateLesson(lessonID, data) {
      try {
        await updateLessonAPI(lessonID, data)
        const index = this.lessons.findIndex(l => l.lessonID === lessonID)
        if (index !== -1) {
          this.lessons[index] = { ...this.lessons[index], ...data }
        }
      } catch (err) {
        console.error('Update lesson failed:', err)
      }
    },

    async deleteLesson(lessonID) {
      try {
        await deleteLessonAPI(lessonID)
        this.lessons = this.lessons.filter(l => l.lessonID !== lessonID)
      } catch (err) {
        console.error('Delete lesson failed:', err)
      }
    }
  }
})