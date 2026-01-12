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

const LoginModal = ({ isOpen, onClose }) => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const auth = useAppSelector(selectAuth);
  
  const [step, setStep] = useState('phone'); // 'phone', 'otp'
  const [countryCode, setCountryCode] = useState('+91');
  const [mobileNumber, setMobileNumber] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [resendTimer, setResendTimer] = useState(0);
  const [focusedIndex, setFocusedIndex] = useState(0);

  useEffect(() => {
    if (auth.isAuthenticated) {
      onClose();
      router.push('/home');
    }
  }, [auth.isAuthenticated, router, onClose]);

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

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
      document.getElementById(`modal-otp-${index + 1}`)?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      setFocusedIndex(index - 1);
      document.getElementById(`modal-otp-${index - 1}`)?.focus();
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
        onClose();
        router.push('/profile');
      }
    } catch (error) {
      dispatch(setError('Login failed. Please try again.'));
    }
  };

  const handleSocialLogin = (provider) => {
    // Mock social login
    alert(`${provider} login coming soon!`);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-4xl mx-4 flex items-center">
        {/* Left Section - Promotional Banner (Shorter, behind right panel) */}
        <div className="hidden md:block w-[45%] relative">
          <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-[#c14646] to-[#a83838] relative shadow-xl" style={{ marginRight: '-24px' }}>
            {/* Background Image */}
            <div 
              className="absolute inset-0 bg-cover bg-center opacity-30"
              style={{
                backgroundImage: "url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&q=80')"
              }}
            />
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#c14646]/90 to-[#a83838]/90" />
            
            <div className="relative z-10 p-8 text-white min-h-[520px] flex flex-col justify-center">
              {/* Logo */}
              <div className="mb-6">
                <h1 className="text-3xl font-black tracking-tight">Tranzo</h1>
                <div className="w-12 h-1 bg-white/60 rounded-full mt-2"></div>
              </div>
              
              {/* Tagline */}
              <h2 className="text-2xl font-bold mb-4 leading-tight">
                The Ultimate<br />Travel App
              </h2>
              
              {/* Features */}
              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 2a8 8 0 100 16 8 8 0 000-16zM8 12l-2-2 1.5-1.5L8 9l2.5-2.5L12 8l-4 4z"/>
                    </svg>
                  </div>
                  <span className="text-sm font-medium">Book Buses, Cabs & Trains</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z"/>
                    </svg>
                  </div>
                  <span className="text-sm font-medium">Find Travel Pals</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <span className="text-sm font-medium">Discover Local Guides</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <span className="text-sm font-medium">Enjoy the Journey</span>
                </div>
              </div>
              
              {/* Bottom tagline */}
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <p className="text-sm font-medium">✨ Your adventure starts here</p>
                <p className="text-xs opacity-80 mt-1">Join 50,000+ happy travelers</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section - Login Form (Taller, overshadowing left) */}
        <div className="w-full md:w-[60%] bg-white rounded-2xl shadow-[-20px_0_60px_-15px_rgba(0,0,0,0.3)] relative z-10 overflow-hidden max-h-[90vh]">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          
          <div className="p-10 overflow-y-auto max-h-[90vh] min-h-[580px] flex flex-col justify-center">

          {auth.error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-600">{auth.error}</p>
            </div>
          )}

          {step === 'phone' && (
            <form onSubmit={handleSendOtp} className="space-y-6">
              <div>
                <label htmlFor="modal-mobile" className="block text-sm font-medium text-gray-700 mb-2">
                  Mobile Number
                </label>
                <div className="flex items-center border-2 border-gray-300 rounded-lg focus-within:border-[#c14646] transition-colors">
                  <div className="flex items-center px-3 border-r border-gray-300">
                    <span className="text-2xl mr-2">🇮🇳</span>
                    <select
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      className="border-none outline-none bg-transparent text-sm font-medium"
                    >
                      <option value="+91">+91</option>
                      <option value="+1">+1</option>
                      <option value="+44">+44</option>
                    </select>
                  </div>
                  <input
                    id="modal-mobile"
                    type="tel"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, ''))}
                    placeholder="Enter Mobile Number"
                    className="flex-1 px-4 py-3 outline-none text-base"
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full !h-12 !text-base font-semibold"
                disabled={auth.loading || !mobileNumber || mobileNumber.length < 10}
              >
                {auth.loading ? 'Sending...' : 'CONTINUE'}
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">Or Login/Signup With</span>
                </div>
              </div>

              <div className="flex gap-4 justify-center">
                <button
                  type="button"
                  onClick={() => handleSocialLogin('Google')}
                  className="w-12 h-12 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-[#c14646] transition-colors"
                >
                  <span className="text-xl font-bold text-gray-700">G</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSocialLogin('Email')}
                  className="w-12 h-12 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-[#c14646] transition-colors"
                >
                  <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </button>
              </div>
            </form>
          )}

          {step === 'otp' && (
            <form onSubmit={handleVerifyOtp} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-4 text-center">
                  Enter OTP
                </label>
                <div className="flex justify-center gap-3 mb-4">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      id={`modal-otp-${index}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(index, e)}
                      onFocus={() => setFocusedIndex(index)}
                      className={`w-12 h-14 text-center text-2xl font-bold border-2 rounded-xl transition-all ${
                        focusedIndex === index
                          ? 'border-[#c14646] ring-2 ring-[#e8a0a0]'
                          : 'border-gray-300'
                      } focus:outline-none`}
                      autoFocus={index === 0}
                    />
                  ))}
                </div>
                <p className="text-xs text-gray-500 text-center">
                  Enter any 6 digits (mock mode)
                </p>
              </div>

              <Button
                type="submit"
                className="w-full !h-12 !text-base font-semibold"
                disabled={auth.loading || otp.join('').length !== 6}
              >
                {auth.loading ? 'Verifying...' : 'VERIFY OTP'}
              </Button>

              <div className="flex items-center justify-between text-sm">
                <button
                  type="button"
                  onClick={handleResendOtp}
                  disabled={resendTimer > 0 || auth.loading}
                  className="text-[#c14646] hover:text-[#a83838] font-medium disabled:text-gray-400 disabled:cursor-not-allowed"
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
                  className="text-gray-600 hover:text-gray-800 font-medium"
                >
                  Change Number
                </button>
              </div>
            </form>
          )}

          <p className="text-xs text-gray-500 text-center mt-6">
            By proceeding, you agree to Tranzo's{' '}
            <a href="#" className="text-[#c14646] hover:underline">Privacy Policy</a>,{' '}
            <a href="#" className="text-[#c14646] hover:underline">User Agreement</a> and{' '}
            <a href="#" className="text-[#c14646] hover:underline">T&Cs</a>.
          </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;

