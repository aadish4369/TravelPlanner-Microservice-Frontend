"use client"

import React, { useRef, useState } from 'react';
import styles from './signup.module.scss';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUserCircle } from '@fortawesome/free-regular-svg-icons';
import Input from '../shared/input/Input';

export default function Signup({ onBackToLogin, registrationToken }) {
  const fileInputRef = useRef(null);
  const [profileImage, setProfileImage] = useState(null);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [gender, setGender] = useState('');
  const [dob, setDob] = useState('');
  const [location, setLocation] = useState('');

  const isFormValid =
    profileImage &&
    firstName.trim() &&
    lastName.trim() &&
    gender.trim() &&
    dob &&
    location.trim();

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setProfileImage(URL.createObjectURL(file));
    }
  };

  return (
    <div className={styles.signupContainer}>
      {onBackToLogin && (
        <button type="button" className={styles.backToLogin} onClick={onBackToLogin}>
          ← Back to login
        </button>
      )}
      <h1 className={styles.signupTitle}>Tranzo</h1>
      <div className={styles.uploadSection}>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className={styles.fileInput}
        />
        <button
          type="button"
          className={styles.uploadButton}
          onClick={handleImageClick}
          aria-label="Upload profile image"
        >
          {profileImage ? (
            <img src={profileImage} alt="Profile" className={styles.profileImage} />
          ) : (
            <FontAwesomeIcon icon={faUserCircle} className={styles.uploadIcon} />
          )}
        </button>
        <p className={styles.uploadCaption}>Add your profile picture</p>
      </div>
      <div className={styles.nameRow}>
        <Input
          label="First name"
          value={firstName}
          onChange={setFirstName}
          placeholder="First name"
        />
        <Input
          label="Last name"
          value={lastName}
          onChange={setLastName}
          placeholder="Last name"
        />
      </div>
      <div className={styles.genderDobRow}>
        <Input
          label="Gender"
          value={gender}
          onChange={setGender}
          placeholder="Gender"
        />
        <Input
          label="DOB"
          type="date"
          value={dob}
          onChange={setDob}
          placeholder="Date of birth"
        />
      </div>
      <div className={styles.locationRow}>
        <Input
          label="Location"
          value={location}
          onChange={setLocation}
          placeholder="Location"
          className={styles.fullWidthInput}
        />
      </div>
      <button
        type="button"
        className={`${styles.registerButton} ${isFormValid ? styles.registerButtonActive : ''}`}
        onClick={() => {}}
        disabled={!isFormValid}
      >
        Register
      </button>
    </div>
  );
}
