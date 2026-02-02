"use client"

import React from 'react';
import Image from 'next/image';
import styles from './LoginSignupModal.module.scss';
import Login from './login';
import Signup from './signup';

export default function LoginSignupModal() {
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
        {/* <Login /> */}
        <Signup />
      </div>
    </div>
  );
}
