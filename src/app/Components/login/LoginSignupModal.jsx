"use client"

import React, { useState } from 'react';
import Image from 'next/image';
import styles from './LoginSignupModal.module.scss';
import Login from './login';
import Signup from './signup';

export default function LoginSignupModal({ onLoginSuccess }) {
  const [view, setView] = useState('login');
  const [registrationToken, setRegistrationToken] = useState(null);

  const handleGoToSignup = (token) => {
    setRegistrationToken(token ?? null);
    setView('signup');
  };

  return (
    <div className={styles.modalContainer}>
      <div className={styles.imageSection}>
        <div className={styles.imageWrapper}>
          <Image
            src="/Tranzo.png"
            alt="logo"
            fill
            sizes="50vw"
            className={styles.loginImage}
          />
        </div>
      </div>
      <div className={styles.formSection}>
        {view === 'login' ? (
          <Login
            onGoToSignup={handleGoToSignup}
            onLoginSuccess={onLoginSuccess}
          />
        ) : (
          <Signup
            onBackToLogin={() => setView('login')}
            registrationToken={registrationToken}
          />
        )}
      </div>
    </div>
  );
}
