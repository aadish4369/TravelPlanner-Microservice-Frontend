import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  profile: {
    user_profile_uuid: null,
    user_id: null,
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
  },
  profileCompleted: false,
  loading: false,
  error: null,
};

export const userProfileSlice = createSlice({
  name: 'userProfile',
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
    setProfile: (state, action) => {
      state.profile = { ...state.profile, ...action.payload };
      state.loading = false;
      state.error = null;
    },
    updateProfileField: (state, action) => {
      const { field, value } = action.payload;
      state.profile[field] = value;
    },
    setProfileCompleted: (state, action) => {
      state.profileCompleted = action.payload;
    },
    clearProfile: (state) => {
      state.profile = initialState.profile;
      state.profileCompleted = false;
      state.error = null;
    },
  },
});

export const {
  setLoading,
  setError,
  setProfile,
  updateProfileField,
  setProfileCompleted,
  clearProfile,
} = userProfileSlice.actions;

export const selectProfile = (state) => state.userProfile.profile;
export const selectProfileCompleted = (state) => state.userProfile.profileCompleted;
export const selectProfileLoading = (state) => state.userProfile.loading;

export default userProfileSlice.reducer;

