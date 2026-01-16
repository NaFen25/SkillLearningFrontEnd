import request from '../service/request'

// ✅ Mark a lesson as completed
export const markLessonAsCompletedAPI = ({ enrollmentID, courseID, lessonID }) => {
  return request({
    url: '/progress/complete',
    method: 'POST',
    data: {
      enrollmentID,
      courseID,
      lessonID
    }
  })
}

// 📊 Get all lesson progress by enrollment ID
export const getProgressByEnrollmentAPI = (enrollmentID) => {
  return request({
    url: `/progress/enrollment/${enrollmentID}`,
    method: 'GET'
  })
}

// 📈 Get progress percentage for a course
export const getProgressPercentageAPI = (enrollmentID, courseID) => {
  return request({
    url: `/progress/percentage/${enrollmentID}/${courseID}`,
    method: 'GET'
  })
}

// 🔄 (Optional) Reset progress for a specific enrollment (for admin/testing)
export const resetEnrollmentProgressAPI = (enrollmentID) => {
  return request({
    url: `/progress/reset/${enrollmentID}`,
    method: 'DELETE'
  })
}

export const createOrUpdateLessonProgressAPI = ({ enrollmentID, courseID, lessonID, status = "not started" }) => {
  return request({
    url: '/progress/init',
    method: 'POST',
    data: {
      enrollmentID,
      courseID,
      lessonID,
      status
    }
  });
};