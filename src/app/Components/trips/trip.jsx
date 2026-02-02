import React from 'react';
import styles from './trip.module.scss';

export default function Trip() {
  return (
    <div className={styles.tripContainer}>
      <h2 className={styles.heading}>Featured Trips</h2>
    </div>
  );
}
