import request from '../service/request'

// Sign in
export const signInAPI = (formData) => {
  return request({
    url: '/auth/signin',
    method: 'POST',
    data: formData
  })
}

// Sign up
export const signUpAPI = (formData) => {
  return request({
    url: '/auth/signup',
    method: 'POST',
    data: formData
  })
}

// Get users by role
export const getUsersByRoleIDAPI = (roleID) => {
  return request({
    url: `/auth/user/role/${roleID}`,
    method: 'GET'
  })
}

export const getAllUsersAPI = () => {
  return request({
    url: '/auth/user/all',
    method: 'GET'
  })
}

export const updateUserAPI = (userID, updatedData) => {
  return request({
    url: `/auth/user/${userID}`,
    method: 'PATCH',
    data: updatedData
  })
}

export const deleteUserAPI = (userID) => {
  return request({
    url: `/auth/user/${userID}`,
    method: 'DELETE'
  })
}

export const resetPasswordAPI = (email, newPassword) => {
  return request({
    url: '/auth/reset-password',
    method: 'POST',
    data: { email, newPassword }
  })
}

// Send OTP to email
export const sendResetOTPAPI = (email) => {
  return request({
    url: '/auth/reset/send-otp',
    method: 'POST',
    data: { email }
  })
}

// Verify OTP and reset password
export const verifyResetOTPAPI = (email, otp, newPassword) => {
  return request({
    url: '/auth/reset/verify-otp',
    method: 'POST',
    data: { email, otp, newPassword }
  })
}

export const updateMySettingsAPI = (payload, avatarFile) => {
  const hasAvatar = !!avatarFile;

  if (hasAvatar) {
    const formData = new FormData();

    // Append all key-value pairs from payload
    Object.entries(payload).forEach(([key, value]) => {
      formData.append(key, value);
    });

    // Append avatar file
    formData.append('file', avatarFile); // backend expects 'file'
    return request({
      url: '/auth/user/update',
      method: 'PUT',
      data: formData,
    });
  } else {
    return request({
      url: '/auth/user/update',
      method: 'PUT',
      data: payload,
    });
  }

  // If no avatar, send JSON payload

};





export const updatePasswordAPI = ({ email, currentPassword, newPassword }) => {
  return request({
    url: '/auth/user/updatepassword',
    method: 'PUT',
    data: { email, currentPassword, newPassword }
  });
};

export const getUserByUserIDAPI = (id) => {
  return request({
    url: `/auth/user/user/${id}`,
    method: 'GET',
  });
};
