"use client"

import React, { useState } from 'react';
import styles from './OtpReceive.module.scss';
import Input from '../shared/input/Input';

const OTP_LENGTH = 6;

export default function OtpReceive({ phone, onVerify, onBack }) {
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const isOtpValid = otp.length === OTP_LENGTH;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isOtpValid || !onVerify) return;
    setError('');
    setLoading(true);
    try {
      await onVerify(otp);
    } catch (err) {
      setError(err?.message || 'Verification failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (value) => {
    const digits = value.replace(/\D/g, '').slice(0, OTP_LENGTH);
    setOtp(digits);
  };

  return (
    <div className={styles.otpContainer}>
      <h1 className={styles.otpTitle}>Tranzo</h1>
      <p className={styles.otpSubtitle}>
        Enter the OTP sent to {phone || 'your number'}
      </p>
      <form onSubmit={handleSubmit} className={styles.otpForm}>
        <Input
          label="OTP"
          value={otp}
          onChange={handleOtpChange}
          placeholder="Enter 6-digit OTP"
          type="tel"
          inputMode="numeric"
          maxLength={OTP_LENGTH}
          className={styles.otpInput}
        />
        {error && <p className={styles.otpError}>{error}</p>}
        <button
          type="submit"
          className={`${styles.verifyButton} ${isOtpValid ? styles.verifyButtonActive : ''}`}
          disabled={!isOtpValid || loading}
        >
          {loading ? 'Verifying...' : 'Verify OTP'}
        </button>
        <button
          type="button"
          className={styles.backButton}
          onClick={onBack}
        >
          Change number
        </button>
      </form>
    </div>
  );
}
