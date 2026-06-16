"use client"

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './Banner.module.scss';
import primaryButtonStyles from '../shared/buttons/PrimaryButton.module.scss';
import secondaryButtonStyles from '../shared/buttons/SecondaryButton.module.scss';
import Searchbar from '../searchbar/searchbar';

export default function Banner() {
  return (
    <div className={styles.banner}>
      <div className={styles.imageContainer}>
        <Image
          src="/cover.png"
          alt="Travel banner"
          fill
          className={styles.image}
          priority
        />
      </div>
      <div className={styles.content}>
        <div className={styles.leftContent}>
          <h2 className={styles.text}>Find People.</h2>
          <h2 className={styles.text}>Plan Trips.</h2>
          <h2 className={styles.text}>Travel Together</h2>
          <p className={styles.description}>
          Create or join trips with verified travellers and local guides.
          </p>
          <div className={styles.buttonContainer}>
            <Link href="/trip/create" className={primaryButtonStyles.primaryButton}>
              <span>Create a Trip</span>
            </Link>
            <Link href="/trips" className={secondaryButtonStyles.secondaryButton}>
              <span>Join a Trip</span>
            </Link>
          </div>
        </div>
      </div>
      <div className={styles.searchbarContainer}>
        <Searchbar onSearch={(filters) => console.log('Search filters:', filters)} />
      </div>
    </div>
  );
}
