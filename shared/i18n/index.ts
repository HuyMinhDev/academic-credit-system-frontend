import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import vi_common from './locales/vi/common';
import en_common from './locales/en/common';
import vi_dashboard from './locales/vi/dashboard';
import en_dashboard from './locales/en/dashboard';
import vi_campaigns from './locales/vi/campaigns';
import en_campaigns from './locales/en/campaigns';
import vi_brands from './locales/vi/brands';
import en_brands from './locales/en/brands';
import vi_campaignDetail from './locales/vi/campaignDetail';
import en_campaignDetail from './locales/en/campaignDetail';
import vi_settings from './locales/vi/setting';
import en_settings from './locales/en/setting';

const resources = {
  vi: {
    common: vi_common,
    dashboard: vi_dashboard,
    campaigns: vi_campaigns,
    brands: vi_brands,
    campaignDetail: vi_campaignDetail,
    settings: vi_settings,
  },
  en: {
    common: en_common,
    dashboard: en_dashboard,
    campaigns: en_campaigns,
    brands: en_brands,
    campaignDetail: en_campaignDetail,
    settings: en_settings,
  },
};

const isClient = typeof window !== 'undefined';

if (!i18n.isInitialized) {
  i18n.use(initReactI18next);
  if (isClient) {
    // Only attach detector in browser to avoid SSR/localStorage issues
    i18n.use(LanguageDetector);
  }

  i18n
    .init({
      resources,
      fallbackLng: process.env.NEXT_PUBLIC_DEFAULT_LANGUAGE || 'vi',
      debug: false,
      interpolation: { escapeValue: false },
      ns: ['common', 'dashboard', 'campaigns'],
      defaultNS: 'common',
      detection: isClient
        ? {
            order: ['localStorage', 'navigator', 'htmlTag'],
            caches: ['localStorage'],
            lookupLocalStorage: 'i18nextLng',
          }
        : undefined,
    })
    .then(() => {
      // Post processor (after init)
      i18n.use({
        type: 'postProcessor',
        name: 'envReplace',
        process(value: string) {
          return value
            .replace(/\{\{appname\}\}/g, process.env.NEXT_PUBLIC_APP_NAME || 'Zalo Apps')
            .replace(/\{\{count\}\}/g, '1000');
        },
      });
    });
}

export default i18n;
