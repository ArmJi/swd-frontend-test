'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import styles from '@/styles/home.module.scss';

export default function Home() {
  const router = useRouter();
  const { t } = useLanguage();

  return (
    <div className={styles.container}>
      <div className={styles.cards}>
        <div className={styles.card} onClick={() => router.push('/test1')}>
          <p className={styles.cardTitle}>{t('home.test1Title')}</p>
          <p className={styles.cardDesc}>{t('home.test1Desc')}</p>
        </div>
        <div className={styles.card} onClick={() => router.push('/test2')}>
          <p className={styles.cardTitle}>{t('home.test2Title')}</p>
          <p className={styles.cardDesc}>{t('home.test2Desc')}</p>
        </div>
      </div>
    </div>
  );
}
