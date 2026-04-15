'use client';

import React from 'react';
import { Provider } from 'react-redux';
import { store } from '@/store';
import { LanguageProvider } from '@/contexts/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';
import styles from '@/styles/clientLayout.module.scss';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <LanguageProvider>
        <div className={styles.wrapper}>
          <div className={styles.langSwitcher}>
            <LanguageSwitcher />
          </div>
          <div className={styles.content}>{children}</div>
        </div>
      </LanguageProvider>
    </Provider>
  );
}
