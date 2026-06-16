"use client"

import React, { useState } from 'react';
import styles from './Navbar.module.scss';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUserCircle } from '@fortawesome/free-regular-svg-icons';
import Modal from '../shared/modal/Modal';
import LoginSignupModal from '../login/LoginSignupModal';

export default function Navbar() {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      <h1 className={styles.logo} >Tranzo</h1>
      <div className={styles.centeralElements}>
        <Link href="/explore-trips">Explore Trips</Link>
        <Link href="/guides">Book Guides</Link>
        <Link href="/about-us">About</Link>
        <Link href="/faqs">FAQs</Link>
      </div>
      <div className={styles.rightElements}>
        <FontAwesomeIcon icon={faUserCircle} className={styles.userIcon} />
        <span onClick={() => setIsLoginModalOpen(true)}>Login / Signup</span>
      </div>

      <Modal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)}>
        <LoginSignupModal onLoginSuccess={() => setIsLoginModalOpen(false)} />
      </Modal>
    </nav>
  );
}
