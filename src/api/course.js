import request from '../service/request'

// Create a new course
export const createCourseAPI = (courseData, file) => {
  const formData = new FormData();

  // Append each field in courseData
  for (const key in courseData) {
    if (courseData[key] !== null && courseData[key] !== undefined) {
      formData.append(key, courseData[key]);
    }
  }

  // Append the image file (optional)
  if (file) {
    formData.append('file', file); // Use same field name as in multer config
  }

  return request({
    url: '/course',
    method: 'POST',
    data: formData,
  });
};


// Fetch all courses
export const fetchCoursesAPI = () => {
  return request({
    url: `/course`,
    method: 'GET'
  })
}

// Fetch one course by ID
export const fetchCourseByIdAPI = (id) => {
  return request({
    url: `/course/${id}`,
    method: 'GET'
  })
}

export const fetchCoursesByUserIdAPI = (userID) => {
  return request({
    url: `/course/user/${userID}`,
    method: 'GET'
  });
};

// Update a course
// export const updateCourseAPI = (id, courseData) => {
//   return request({
//     url: `/course/${id}`,
//     method: 'PUT',
//     data: courseData
//   })
// }

export const updateCourseAPI = (id, courseData, file) => {
  const formData = new FormData();
  Object.entries(courseData).forEach(([key, value]) => {
      formData.append(key, value);
    });
  if (file) formData.append("file", file); // Must match multer's upload.single("image")

  return request({
    url: `/course/${id}`,
    method: "PUT",
    data: formData,
  });
};

// Delete a course
export const deleteCourseAPI = (id) => {
  return request({
    url: `/course/${id}`,
    method: 'DELETE'
  })
}