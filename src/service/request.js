import axios from 'axios'

// Create an instance
const axiosInstance = axios.create({
  baseURL: 'http://localhost:5000/api', 
})

// Request interceptor
axiosInstance.interceptors.request.use(
  config => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  error => Promise.reject(error)
)

// Response interceptor
axiosInstance.interceptors.response.use(
  response => response,
  error => {
    // Handle errors globally
    if (error.response && error.response.status === 401) {
      console.error('Unauthorized! Maybe redirect to login.')
    }
    return Promise.reject(error)
  }
)

export default axiosInstance