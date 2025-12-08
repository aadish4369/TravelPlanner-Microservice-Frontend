// Mock API service - Replace with actual API calls when backend is ready

const MOCK_DELAY = 1000; // Simulate network delay

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const api = {
  // Send OTP (both send and resend)
  sendOtp: async (countryCode, mobileNumber) => {
    await delay(MOCK_DELAY);
    
    // Mock response - any OTP works
    return {
      statusCode: 200,
      status: 'success',
      statusMessage: 'OTP sent successfully',
      data: {
        exists: false,
        userId: 'mock-user-id-' + Date.now(),
      },
    };
  },

  // Verify OTP
  verifyOtp: async (mobileNumber, emailId, otp) => {
    await delay(MOCK_DELAY);
    
    // Mock - accept any OTP
    return {
      statusCode: 200,
      status: 'success',
      statusMessage: 'OTP verified successfully',
      data: {
        userExists: false,
      },
    };
  },

  // Signup
  signup: async (userData) => {
    await delay(MOCK_DELAY);
    
    return {
      statusCode: 200,
      status: 'success',
      statusMessage: 'User created successfully',
      data: {
        accessToken: 'mock-access-token-' + Date.now(),
        userId: 'mock-user-id-' + Date.now(),
        profileCompleted: false,
      },
    };
  },

  // Logout
  logout: async () => {
    await delay(500);
    return {
      statusCode: 200,
      status: 'success',
      statusMessage: 'Logged out successfully',
      data: {},
    };
  },

  // Get user profile
  getUserProfile: async (userId) => {
    await delay(MOCK_DELAY);
    
    return {
      statusCode: 200,
      status: 'success',
      statusMessage: 'Profile retrieved successfully',
      data: {
        user_profile_uuid: 'profile-uuid-' + Date.now(),
        user_id: userId,
        first_name: '',
        middle_name: '',
        last_name: '',
        email: '',
        bio: '',
        gender: '',
        date_of_birth: '',
        location: '',
        profile_pic_url: '',
        verification_status: 'NOT_VERIFIED',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
    };
  },

  // Update user profile
  updateUserProfile: async (userId, profileData) => {
    await delay(MOCK_DELAY);
    
    return {
      statusCode: 200,
      status: 'success',
      statusMessage: 'Profile updated successfully',
      data: {
        ...profileData,
        updated_at: new Date().toISOString(),
      },
    };
  },

  // Update profile photo
  updateProfilePhoto: async (userId, url) => {
    await delay(MOCK_DELAY);
    
    return {
      statusCode: 200,
      status: 'success',
      statusMessage: 'Profile photo updated successfully',
    };
  },

  // Delete profile photo
  deleteProfilePhoto: async (userId) => {
    await delay(MOCK_DELAY);
    
    return {
      statusCode: 200,
      status: 'success',
      statusMessage: 'Profile photo deleted successfully',
    };
  },
};

