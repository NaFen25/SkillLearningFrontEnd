// src/stores/course.js
import { defineStore } from 'pinia'
import {
  fetchCoursesAPI,
  fetchCourseByIdAPI,
  fetchCoursesByUserIdAPI,
  createCourseAPI,
  updateCourseAPI,
  deleteCourseAPI
} from '../api/course.js'


export const useCourseStore = defineStore('course', {
  state: () => ({
    courses: [],
    currentCourse: null,
    isLoading: false,
    error: ''
  }),

  actions: {
    async fetchCourses() {
      this.isLoading = true
      this.error = ''
      try {
        const res = await fetchCoursesAPI()
        this.courses = res.data
      } catch (err) {
        this.error = err.response?.data?.message || err.message
      } finally {
        this.isLoading = false
      }
    },

    async fetchCoursebyID(id) {
      this.isLoading = true
      this.error = ''
      try {
        const res = await fetchCourseByIdAPI(id)
        this.currentCourse = res.data
      } catch (err) {
        this.error = err.response?.data?.message || err.message
      } finally {
        this.isLoading = false
      }
    },

    async fetchCoursesByUserID(userID) {
      this.isLoading = true
      this.error = ''
      try {
        const res = await fetchCoursesByUserIdAPI(userID)
        this.courses = res.data
      } catch (err) {
        this.error = err.response?.data?.message || err.message
      } finally {
        this.isLoading = false
      }
    },

    async createCourse(courseData, file) {
      this.isLoading = true
      this.error = ''
      try {
        const res = await createCourseAPI(courseData, file)
        this.courses.push(res.data)
        return res.data
      } catch (err) {
        this.error = err.response?.data?.message || err.message
        throw err
      } finally {
        this.isLoading = false
      }
    },

    async updateCourse(id, courseData, file) {
      this.isLoading = true
      this.error = ''
      try {
        const res = await updateCourseAPI(id, courseData, file)
        const idx = this.courses.findIndex(c => c.courseID === id)
        if (idx !== -1) this.courses.splice(idx, 1, res.data)
        if (this.currentCourse?.courseID === id) {
          this.currentCourse = res.data
        }
        return res.data
      } catch (err) {
        this.error = err.response?.data?.message || err.message
        throw err
      } finally {
        this.isLoading = false
      }
    },

    async deleteCourse(id) {
      this.isLoading = true
      this.error = ''
      try {
        await deleteCourseAPI(id)
        this.courses = this.courses.filter(c => c.courseID !== id)
      } catch (err) {
        this.error = err.response?.data?.message || err.message
        throw err
      } finally {
        this.isLoading = false
      }
    }
  }
})
