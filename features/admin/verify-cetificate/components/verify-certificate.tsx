'use client';

import { CertificateVerifier } from './certificate-verifier';
import { useI18n } from '@/hooks/useI18n';

export function VerifyCertificateDashboard() {
  const { t } = useI18n();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {t('verifyCertificate:pageTitle')}
          </h1>
          <p className="text-muted-foreground">{t('verifyCertificate:pageSubtitle')}</p>
        </div>
      </div>

      <CertificateVerifier />
    </div>
  );
}
