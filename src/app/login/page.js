'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store';
import { 
  setLoading, 
  setError, 
  sendOtpSuccess, 
  loginSuccess,
  selectAuth 
} from '@/store/slices/authSlice';
import { api } from '@/lib/api';
import Button from '@/components/ui/Button';

export default function LoginPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const auth = useAppSelector(selectAuth);
  
  const [step, setStep] = useState('phone'); // 'phone', 'otp'
  const [countryCode, setCountryCode] = useState('+1');
  const [mobileNumber, setMobileNumber] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [resendTimer, setResendTimer] = useState(0);
  const [focusedIndex, setFocusedIndex] = useState(0);

  useEffect(() => {
    if (auth.isAuthenticated) {
      router.push('/profile');
    }
  }, [auth.isAuthenticated, router]);

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const handleSendOtp = async (e) => {
    e.preventDefault();
    
    if (!mobileNumber || mobileNumber.length < 10) {
      dispatch(setError('Please enter a valid mobile number'));
      return;
    }

    dispatch(setLoading(true));
    dispatch(setError(null));

    try {
      const response = await api.sendOtp(countryCode, mobileNumber);
      
      if (response.statusCode === 200) {
        dispatch(sendOtpSuccess({ mobileNumber, countryCode }));
        setStep('otp');
        setResendTimer(60);
      } else {
        dispatch(setError(response.statusMessage || 'Failed to send OTP'));
      }
    } catch (error) {
      dispatch(setError('Something went wrong. Please try again.'));
    }
  };

  const handleResendOtp = async () => {
    if (resendTimer > 0) return;
    
    dispatch(setLoading(true));
    dispatch(setError(null));

    try {
      const response = await api.sendOtp(countryCode, mobileNumber);
      
      if (response.statusCode === 200) {
        setResendTimer(60);
        setOtp(['', '', '', '', '', '']);
        setFocusedIndex(0);
        dispatch(setError(null));
      } else {
        dispatch(setError(response.statusMessage || 'Failed to resend OTP'));
      }
    } catch (error) {
      dispatch(setError('Something went wrong. Please try again.'));
    }
  };

  const handleOtpChange = (index, value) => {
    if (value.length > 1) return;
    
    const newOtp = [...otp];
    newOtp[index] = value.replace(/\D/g, '');
    setOtp(newOtp);

    if (value && index < 5) {
      setFocusedIndex(index + 1);
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      setFocusedIndex(index - 1);
      document.getElementById(`otp-${index - 1}`)?.focus();
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    
    const otpValue = otp.join('');
    if (otpValue.length !== 6) {
      dispatch(setError('Please enter a valid 6-digit OTP'));
      return;
    }

    dispatch(setLoading(true));
    dispatch(setError(null));

    try {
      const response = await api.verifyOtp(mobileNumber, '', otpValue);
      
      if (response.statusCode === 200) {
        // After OTP verification, proceed to login/signup
        await handleLogin();
      } else {
        dispatch(setError(response.statusMessage || 'Invalid OTP'));
      }
    } catch (error) {
      dispatch(setError('Something went wrong. Please try again.'));
    }
  };

  const handleLogin = async () => {
    try {
      const otpValue = otp.join('');
      const response = await api.signup({ 
        mobileNumber, 
        countryCode,
        otp: otpValue 
      });
      
      if (response.statusCode === 200) {
        dispatch(loginSuccess({
          accessToken: response.data.accessToken,
          userId: response.data.userId,
        }));
        router.push('/profile');
      }
    } catch (error) {
      dispatch(setError('Login failed. Please try again.'));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl shadow-2xl p-8 sm:p-10 border border-gray-100">
          {/* Logo/Brand Section */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl mb-4 shadow-lg">
              <span className="text-2xl font-bold text-white">T</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Login to Tranzo
            </h1>
            <p className="text-gray-600 text-sm">
              {step === 'phone' 
                ? 'Enter your phone number to continue' 
                : `We've sent an OTP to ${countryCode} ${mobileNumber}`
              }
            </p>
          </div>

          {auth.error && (
            <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-lg animate-fade-in">
              <div className="flex items-center">
                <svg className="w-5 h-5 text-red-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <p className="text-sm text-red-700">{auth.error}</p>
              </div>
            </div>
          )}

          {step === 'phone' && (
            <form onSubmit={handleSendOtp} className="space-y-6">
              <div>
                <label htmlFor="countryCode" className="block text-sm font-semibold text-gray-700 mb-2">
                  Country Code
                </label>
                <select
                  id="countryCode"
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white text-gray-900 font-medium"
                >
                  <option value="+1">+1 (US/Canada)</option>
                  <option value="+91">+91 (India)</option>
                  <option value="+44">+44 (UK)</option>
                  <option value="+61">+61 (Australia)</option>
                  <option value="+86">+86 (China)</option>
                </select>
              </div>

              <div>
                <label htmlFor="mobileNumber" className="block text-sm font-semibold text-gray-700 mb-2">
                  Mobile Number
                </label>
                <input
                  id="mobileNumber"
                  type="tel"
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, ''))}
                  placeholder="1234567890"
                  className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-lg font-medium"
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full !h-12 !text-base font-semibold shadow-lg hover:shadow-xl transition-all"
                disabled={auth.loading}
              >
                {auth.loading ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending OTP...
                  </span>
                ) : (
                  'Send OTP'
                )}
              </Button>
            </form>
          )}

          {step === 'otp' && (
            <form onSubmit={handleVerifyOtp} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-4 text-center">
                  Enter OTP
                </label>
                <div className="flex justify-center gap-3 mb-4">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      id={`otp-${index}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(index, e)}
                      onFocus={() => setFocusedIndex(index)}
                      className={`w-12 h-14 text-center text-2xl font-bold border-2 rounded-xl transition-all ${
                        focusedIndex === index
                          ? 'border-blue-500 ring-2 ring-blue-200'
                          : 'border-gray-300'
                      } focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200`}
                      autoFocus={index === 0}
                    />
                  ))}
                </div>
                <p className="text-xs text-gray-500 text-center mt-2">
                  Enter any 6 digits (mock mode)
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <Button
                  type="submit"
                  className="w-full !h-12 !text-base font-semibold shadow-lg hover:shadow-xl transition-all"
                  disabled={auth.loading || otp.join('').length !== 6}
                >
                  {auth.loading ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Verifying...
                    </span>
                  ) : (
                    'Verify OTP'
                  )}
                </Button>

                <div className="flex items-center justify-between text-sm">
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    disabled={resendTimer > 0 || auth.loading}
                    className="text-blue-600 hover:text-blue-800 font-medium disabled:text-gray-400 disabled:cursor-not-allowed transition-colors"
                  >
                    {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend OTP'}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setStep('phone');
                      setOtp(['', '', '', '', '', '']);
                      setFocusedIndex(0);
                      dispatch(setError(null));
                    }}
                    className="text-gray-600 hover:text-gray-800 font-medium transition-colors"
                  >
                    Change Number
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* Footer */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-xs text-center text-gray-500">
              By continuing, you agree to our Terms of Service and Privacy Policy
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
