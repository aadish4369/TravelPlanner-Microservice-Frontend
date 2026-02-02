import React from 'react';
import styles from './Home.module.scss';
import Banner from './Banner';
import Trips from '../trips/trip';

export default function Home() {
  return (
    <div className={styles.container}>
      <Banner />
      <Trips />
    </div>
  );
}
