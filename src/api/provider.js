import request from '../service/request'

// Create a new provider profile
export const createProviderProfileAPI = (profileData) => {
  return request({
    url: '/providers',
    method: 'POST',
    data: profileData
  })
}

// Get all provider profiles
export const fetchAllProviderProfilesAPI = () => {
  return request({
    url: '/providers',
    method: 'GET'
  })
}

// Get a provider profile by user ID
export const fetchProviderProfileByUserIdAPI = (userID) => {
  return request({
    url: `/providers/${userID}`,
    method: 'GET'
  })
}

// Update a provider profile
export const updateProviderProfileAPI = (userID, updatedData) => {
  return request({
    url: `/providers/${userID}`,
    method: 'PUT',
    data: updatedData
  })
}

// Delete a provider profile
export const deleteProviderProfileAPI = (userID) => {
  return request({
    url: `/providers/${userID}`,
    method: 'DELETE'
  })
}
