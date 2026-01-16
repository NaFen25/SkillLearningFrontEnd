import request from '../service/request'

// Create a new lesson
export const createLessonAPI = (lessonData) => {
  return request({
    url: '/lesson/create',
    method: 'POST',
    data: lessonData
  })
}

// Fetch lessons by courseID
export const fetchLessonsByCourseAPI = (courseID) => {
  return request({
    url: `/lesson/course/${courseID}`,
    method: 'GET'
  })
}

// Update a lesson
export const updateLessonAPI = (lessonID, lessonData) => {
  return request({
    url: `/lesson/update/${lessonID}`,
    method: 'PUT',
    data: lessonData
  })
}

// Delete a lesson
export const deleteLessonAPI = (lessonID) => {
  return request({
    url: `/lesson/delete/${lessonID}`,
    method: 'DELETE'
  })
}