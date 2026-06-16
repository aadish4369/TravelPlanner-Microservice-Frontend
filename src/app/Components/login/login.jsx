"use client"

import React, { useState } from 'react';
import Link from 'next/link';
import { useDispatch } from 'react-redux';
import styles from './login.module.scss';
import MobileNumberInput from '../shared/input/MobileNumberInput';
import OtpReceive from './OtpReceive';
import ApiService from '@/lib/ApiService';
import { setUser, setIsLogged } from '@/store/authSlice';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';

const AUTH_API_BASE = process.env.NEXT_PUBLIC_AUTH_API_URL || 'http://localhost:8080';
const apiService = new ApiService(AUTH_API_BASE);

export default function Login({ onGoToSignup, onLoginSuccess }) {
  const dispatch = useDispatch();
  const [phone, setPhone] = useState('');
  const [step, setStep] = useState('phone');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const isPhoneValid = phone.length === 10;

  const handleSendOtp = async () => {
    if (!isPhoneValid) return;
    setError('');
    setLoading(true);
    try {
      await apiService.post('/auth/otp/request', { countryCode: '+91', mobileNumber: phone });
      setStep('otp');
    } catch (err) {
      setError(err?.statusMessage || err?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleOtpVerify = async (otp) => {
    const res = await apiService.post('/auth/otp/verify', {
      countryCode: '+91',
      mobileNumber: phone,
      otp,
    });
    const payload = res?.data ?? res;
    const userExists = payload.userExists === true;
    const registrationToken = payload.registrationToken ?? null;

    if (!userExists) {
      onGoToSignup?.(registrationToken);
      return;
    }
    // userExists: true — token is in cookies, fetch user and log in
    const userData = await apiService.get('/user');
    dispatch(setUser(userData?.data ?? userData));
    dispatch(setIsLogged(true));
    onLoginSuccess?.();
  };

  if (step === 'otp') {
    return (
      <OtpReceive
        phone={phone}
        onVerify={handleOtpVerify}
        onBack={() => setStep('phone')}
      />
    );
  }

  return (
    <div className={styles.loginContent}>
      <h1>Tranzo</h1>
      <div className={styles.loginForm}>
          <p>mobile number</p>
          <MobileNumberInput
            value={phone}
            onChange={setPhone}
            placeholder="Phone number"
            className={styles.fullWidthInput}
          />
          {error && <p className={styles.loginError}>{error}</p>}
          <button
            type="button"
            className={`${styles.sendOtpButton} ${isPhoneValid ? styles.sendOtpButtonActive : ''}`}
            onClick={handleSendOtp}
            disabled={!isPhoneValid || loading}
          >
            {loading ? 'Sending...' : 'send otp'}
          </button>
          <p className={styles.orLoginText}>or Login/Signup with</p>
          <div className={styles.socialIcons}>
            <button type="button" className={styles.iconButton} aria-label="Login with Gmail">
              <svg className={styles.googleLogo} viewBox="0 0 24 24" width="20" height="20">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
            </button>
            <button type="button" className={styles.iconButton} aria-label="Login with Email">
              <FontAwesomeIcon icon={faEnvelope} className={styles.socialIcon} />
            </button>
          </div>
          <p className={styles.legalText}>
            By proceeding, you agree to Tranzo&apos;s{' '}
            <Link href="/privacy-policy" className={styles.legalLink}>Privacy Policy</Link>,{' '}
            <Link href="/user-agreement" className={styles.legalLink}>User Agreement</Link>{' '}
            and{' '}
            <Link href="/terms" className={styles.legalLink}>T&Cs</Link>
          </p>
        </div>
    </div>
  );
}
