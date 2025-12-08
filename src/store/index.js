export { makeStore } from './store';
export { useAppDispatch, useAppSelector } from './hooks';
export { 
  increment, 
  decrement, 
  incrementByAmount, 
  reset, 
  selectCount 
} from './slices/counterSlice';
export {
  setLoading as setAuthLoading,
  setError as setAuthError,
  sendOtpSuccess,
  verifyOtpSuccess,
  loginSuccess,
  logout,
  clearError as clearAuthError,
  selectAuth,
  selectIsAuthenticated,
  selectAccessToken,
  selectUserId,
} from './slices/authSlice';
export {
  setLoading as setProfileLoading,
  setError as setProfileError,
  setProfile,
  updateProfileField,
  setProfileCompleted,
  clearProfile,
  selectProfile,
  selectProfileCompleted,
  selectProfileLoading,
} from './slices/userProfileSlice';

