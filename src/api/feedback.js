import request from '../service/request'

// Create new feedback
export const createFeedbackAPI = (feedbackData) => {
  return request({
    url: '/feedback',
    method: 'POST',
    data: feedbackData
  })
}

// Get all feedbacks
export const fetchAllFeedbacksAPI = () => {
  return request({
    url: '/feedback',
    method: 'GET'
  })
}

// Get single feedback by ID
export const fetchFeedbackByIdAPI = (id) => {
  return request({
    url: `/feedback/${id}`,
    method: 'GET'
  })
}

// Get all feedbacks by userID
export const fetchFeedbacksByUserIdAPI = (userID) => {
  return request({
    url: `/feedback/user/${userID}`,
    method: 'GET'
  })
}

// Get all feedbacks for a course
export const fetchFeedbacksByCourseIdAPI = (courseID) => {
  return request({
    url: `/feedback/course/${courseID}`,
    method: 'GET'
  })
}

export const fetchFeedbacksByProviderIdAPI = (providerID) => {
  return request({
    url: `/feedback/provider/${providerID}`,
    method: 'GET'
  })
}

// Update feedback by ID
export const updateFeedbackAPI = (id, feedbackData) => {
  return request({
    url: `/feedback/${id}`,
    method: 'PUT',
    data: feedbackData
  })
}

// Delete feedback by ID
export const deleteFeedbackAPI = (id) => {
  return request({
    url: `/feedback/${id}`,
    method: 'DELETE'
  })
}
