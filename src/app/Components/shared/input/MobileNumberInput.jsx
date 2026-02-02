"use client"

import React from 'react';
import styles from './MobileNumberInput.module.scss';

export default function MobileNumberInput({
  value = '',
  onChange,
  placeholder = 'Phone number',
  className = '',
  disabled = false,
  ...props
}) {
  const handleChange = (e) => {
    const val = e.target.value.replace(/\D/g, '').slice(0, 10);
    if (onChange) onChange(val);
  };

  return (
    <div className={`${styles.mobileInputWrapper} ${className}`.trim()}>
      <span className={styles.countryCode}>+91</span>
      <span className={styles.separator}>|</span>
      <input
        type="tel"
        inputMode="numeric"
        pattern="[0-9]*"
        className={styles.phoneInput}
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        disabled={disabled}
        maxLength={10}
        {...props}
      />
    </div>
  );
}
