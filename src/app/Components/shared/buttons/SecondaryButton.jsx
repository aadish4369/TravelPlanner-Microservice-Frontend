"use client"

import React from 'react';
import styles from './SecondaryButton.module.scss';

export default function SecondaryButton({ text, children, onClick, className = '', ...props }) {
  return (
    <button 
      className={`${styles.secondaryButton} ${className}`.trim()}
      onClick={onClick}
      {...props}
    >
      {text || children}
    </button>
  );
}
