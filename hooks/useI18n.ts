'use client';

import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import '../shared/i18n';

const ALL_NAMESPACES = [
  'common',
  'dashboard',
  'campaigns',
  'brands',
  'campaignDetail',
  'settings',
  'users',
  'certificates',
] as const;

export const useI18n = () => {
  const { t, i18n, ready } = useTranslation([...ALL_NAMESPACES]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsHydrated(true), 0);

    const syncLanguageToCookie = (lng: string) => {
      document.cookie = `i18nextLng=${lng}; path=/; max-age=31536000; SameSite=Lax`;
    };

    syncLanguageToCookie(i18n.language);

    i18n.on('languageChanged', syncLanguageToCookie);

    return () => {
      clearTimeout(timer);
      i18n.off('languageChanged', syncLanguageToCookie);
    };
  }, [i18n]);

  return {
    t,
    i18n,
    ready: isHydrated && ready,
    currentLanguage: i18n.language,
    isHydrated,
    changeLanguage: i18n.changeLanguage.bind(i18n),
  };
};
