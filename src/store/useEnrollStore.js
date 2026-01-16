import { defineStore } from 'pinia'
import {
  enrollInCourseAPI,
  fetchUserEnrollmentsAPI,
  fetchCourseEnrollmentsAPI,
  updateEnrollmentStatusAPI,
  checkEnrollmentAPI
} from '../api/enroll'

export const useEnrollStore = defineStore('enroll', {
  state: () => ({
    userEnrollments: [],
    courseEnrollments: [],
    isEnrolled: false,
    loading: false,
    error: null,
    enrollmentsByCourse: {},
  }),

  getters: {
    getStudentCountByCourse: (state) => {
      return (courseID) => {
        return state.enrollmentsByCourse[courseID]?.length || 0
      }
    },
    getters: {
  getEnrollStudentCountByCourse: (state) => {
    return (courseID) => {
      return state.enrollmentsByCourse[courseID]?.length || 0;
    };
  }
},

  },

  actions: {
    async enrollInCourse(enrollData) {
      this.loading = true
      this.error = null
      try {
        const response = await enrollInCourseAPI(enrollData)
        this.userEnrollments.push(response.data)
        this.isEnrolled = true
        return response
      } catch (err) {
        this.error = err.response?.data?.message || 'Enrollment failed'
      } finally {
        this.loading = false
      }
    },

    async fetchEnrollmentsByCourseAdmin(courseID) {
      this.loading = true;
      try {
        const res = await fetchCourseEnrollmentsAPI(courseID);
        this.enrollmentsByCourse[courseID] = res.data;  // Store as array
        this.error = null;
      } catch (err) {
        this.error = err;
        this.enrollmentsByCourse[courseID] = []; // fallback
      } finally {
        this.loading = false;
      }
    },

    async fetchEnrollmentsByUser(userID) {
      this.loading = true
      try {
        const response = await fetchUserEnrollmentsAPI(userID)
        console.log(response)
        this.userEnrollments = response.data
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to fetch enrollments'
      } finally {
        this.loading = false
      }
    },

    async fetchEnrollmentsByCourse(courseID) {
      this.loading = true
      try {
        const response = await fetchCourseEnrollmentsAPI(courseID)
        this.courseEnrollments = response.data
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to fetch course enrollments'
      } finally {
        this.loading = false
      }
    },

    async updateEnrollmentStatus(enrollmentID, status) {
      this.loading = true
      try {
        await updateEnrollmentStatusAPI(enrollmentID, status)
        // Optionally update state manually if needed
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to update enrollment status'
      } finally {
        this.loading = false
      }
    },

    async checkEnrollment(userID, courseID) {
      this.loading = true
      try {
        const response = await checkEnrollmentAPI(userID, courseID)
        this.isEnrolled = response.data.isEnrolled
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to check enrollment'
      } finally {
        this.loading = false
      }
    },

    clearEnrollments() {
      this.userEnrollments = []
      this.courseEnrollments = []
      this.isEnrolled = false
      this.error = null
    }
  }
})
