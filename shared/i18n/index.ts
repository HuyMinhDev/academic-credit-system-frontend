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
import vi_users from './locales/vi/users';
import en_users from './locales/en/users';
import vi_organizations from './locales/vi/organizations';
import en_organizations from './locales/en/organizations';
import vi_certificates from './locales/vi/certificates';
import en_certificates from './locales/en/certificates';
import vi_verifyCertificate from './locales/vi/verifyCertificate';
import en_verifyCertificate from './locales/en/verifyCertificate';
import vi_sidebar from './locales/vi/sidebar';
import en_sidebar from './locales/en/sidebar';
import vi_auth from './locales/vi/auth';
import en_auth from './locales/en/auth';

export const SUPPORTED_LANGUAGES = ['vi', 'en'] as const;
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];
export const DEFAULT_LANGUAGE: SupportedLanguage = 'vi';

const resources = {
  vi: {
    common: vi_common,
    dashboard: vi_dashboard,
    campaigns: vi_campaigns,
    brands: vi_brands,
    campaignDetail: vi_campaignDetail,
    settings: vi_settings,
    users: vi_users,
    organizations: vi_organizations,
    certificates: vi_certificates,
    verifyCertificate: vi_verifyCertificate,
    sidebar: vi_sidebar,
    auth: vi_auth,
  },
  en: {
    common: en_common,
    dashboard: en_dashboard,
    campaigns: en_campaigns,
    brands: en_brands,
    campaignDetail: en_campaignDetail,
    settings: en_settings,
    users: en_users,
    organizations: en_organizations,
    certificates: en_certificates,
    verifyCertificate: en_verifyCertificate,
    sidebar: en_sidebar,
    auth: en_auth,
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
      lng: DEFAULT_LANGUAGE,
      fallbackLng: DEFAULT_LANGUAGE,
      supportedLngs: [...SUPPORTED_LANGUAGES],
      debug: false,
      interpolation: { escapeValue: false },
      ns: [
        'common',
        'dashboard',
        'campaigns',
        'brands',
        'campaignDetail',
        'settings',
        'users',
        'organizations',
        'certificates',
        'verifyCertificate',
        'sidebar',
        'auth',
      ],
      defaultNS: 'common',
      returnNull: false,
      detection: isClient
        ? {
            order: ['localStorage', 'navigator', 'htmlTag'],
            caches: ['localStorage'],
            lookupLocalStorage: 'i18nextLng',
            convertDetectedLanguage: (lng: string) =>
              (SUPPORTED_LANGUAGES as readonly string[]).includes(lng.toLowerCase())
                ? lng.toLowerCase()
                : DEFAULT_LANGUAGE,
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
