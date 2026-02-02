"use client"

import React from 'react';
import Image from 'next/image';
import styles from './Banner.module.scss';
import PrimaryButton from '../shared/buttons/PrimaryButton';
import SecondaryButton from '../shared/buttons/SecondaryButton';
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
            <PrimaryButton
              text="Create a Trip"
              onClick={() => {}}
            />
            <SecondaryButton
              text="Join a Trip"
              onClick={() => {}}
            />
          </div>
        </div>
      </div>
      <div className={styles.searchbarContainer}>
        <Searchbar onSearch={(filters) => console.log('Search filters:', filters)} />
      </div>
    </div>
  );
}
