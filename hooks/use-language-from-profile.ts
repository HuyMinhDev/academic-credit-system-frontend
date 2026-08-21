'use client';

import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@/stores';
import '@/shared/i18n';

const SUPPORTED_LANGUAGES = ['vi', 'en'] as const;
type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

function normalizeLanguage(lang: string | null | undefined): SupportedLanguage {
  if (!lang) return 'vi';
  const lower = lang.toLowerCase();
  return SUPPORTED_LANGUAGES.includes(lower as SupportedLanguage)
    ? (lower as SupportedLanguage)
    : 'vi';
}


export function useLanguageFromProfile() {
  const { i18n } = useTranslation();
  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    if (typeof i18n.changeLanguage !== 'function') return;
    const target = normalizeLanguage(user?.language);
    if (i18n.language !== target) {
      i18n.changeLanguage(target);
    }
  }, [user?.language, i18n]);
}

export { normalizeLanguage };
