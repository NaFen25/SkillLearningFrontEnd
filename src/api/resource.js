import request from '../service/request'

// Create a new resource (with file upload)
export const createResourceAPI = (formData) => {
  return request({
    url: '/resource/create',
    method: 'POST',
    data: formData,
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}

// Fetch all resources by lesson ID
export const fetchResourcesByLessonAPI = (lessonID) => {
  return request({
    url: `/resource/lesson/${lessonID}`,
    method: 'GET'
  })
}

// Update a resource
export const updateResourceAPI = (resourceID, resourceData) => {
  return request({
    url: `/resource/${resourceID}`,
    method: 'PUT',
    data: resourceData,
    // Only set headers if not FormData
    headers: resourceData instanceof FormData ? undefined : { 'Content-Type': 'application/json' }
  })
}

// Delete a resource
export const deleteResourceAPI = (resourceID) => {
  return request({
    url: `/resource/delete/${resourceID}`,
    method: 'DELETE'
  })
}

// Download a resource by filename
export const downloadResourceAPI = (filename) => {
  return request({
    url: `/resource/download/${filename}`,
    method: 'GET',
    responseType: 'blob' // required to trigger file download
  })
}