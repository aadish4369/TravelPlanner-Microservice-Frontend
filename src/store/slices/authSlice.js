import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isAuthenticated: false,
  accessToken: null,
  userId: null,
  mobileNumber: null,
  countryCode: null,
  emailId: null,
  otpSent: false,
  loading: false,
  error: null,
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
    sendOtpSuccess: (state, action) => {
      state.mobileNumber = action.payload.mobileNumber;
      state.countryCode = action.payload.countryCode;
      state.otpSent = true;
      state.loading = false;
      state.error = null;
    },
    verifyOtpSuccess: (state, action) => {
      state.emailId = action.payload.emailId;
      state.loading = false;
      state.error = null;
    },
    loginSuccess: (state, action) => {
      state.isAuthenticated = true;
      state.accessToken = action.payload.accessToken;
      state.userId = action.payload.userId;
      state.loading = false;
      state.error = null;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.accessToken = null;
      state.userId = null;
      state.mobileNumber = null;
      state.countryCode = null;
      state.emailId = null;
      state.otpSent = false;
      state.error = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setLoading,
  setError,
  sendOtpSuccess,
  verifyOtpSuccess,
  loginSuccess,
  logout,
  clearError,
} = authSlice.actions;

export const selectAuth = (state) => state.auth;
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectAccessToken = (state) => state.auth.accessToken;
export const selectUserId = (state) => state.auth.userId;

export default authSlice.reducer;

