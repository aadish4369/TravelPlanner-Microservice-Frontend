"use client"

import React from 'react';
import styles from './PrimaryButton.module.scss';

export default function PrimaryButton({ text, children, onClick, className = '', ...props }) {
  return (
    <button 
      className={`${styles.primaryButton} ${className}`.trim()}
      onClick={onClick}
      {...props}
    >
      {text || children}
    </button>
  );
}
