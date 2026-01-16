import request from '../service/request'

export const enrollInCourseAPI = (enrollData) => {
  return request({
    url: '/enroll',
    method: 'POST',
    data: enrollData
  })
}

export const fetchUserEnrollmentsAPI = (userID) => {
  return request({
    url: `/enroll/user/${userID}`,
    method: 'GET'
  })
}

export const fetchCourseEnrollmentsAPI = (courseID) => {
  return request({
    url: `/enroll/course/${courseID}`,
    method: 'GET'
  })
}

export const updateEnrollmentStatusAPI = (enrollmentID, status) => {
  return request({
    url: `/enroll/${enrollmentID}`,
    method: 'PUT',
    data: { status }
  })
}

export const checkEnrollmentAPI = (userID, courseID) => {
  return request({
    url: `/enroll/check`,
    method: 'GET',
    params: { userID, courseID }
  })
}
