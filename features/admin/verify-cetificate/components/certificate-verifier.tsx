'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Search,
  ShieldCheck,
  ShieldAlert,
  FileText,
  Hash,
  Calendar,
  ExternalLink,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import * as React from 'react';
import { useVerifyCertificate } from '@/hooks/use-certificate';
import { extractErrorMessage } from '@/lib/errors';
import { notification } from 'antd';
import { formatVietnamDate } from '@/lib';
import { VerifyCertificateData } from '@/types';
import { useI18n } from '@/hooks/useI18n';

export function CertificateVerifier() {
  const { t } = useI18n();
  const [certificateCode, setCertificateCode] = React.useState('');
  const [verifyResult, setVerifyResult] = React.useState<VerifyCertificateData | null>(null);

  const verifyMutation = useVerifyCertificate({
    onSuccess: (response) => {
      setVerifyResult(response.data);
      notification.success({
        title: t('verifyCertificate:verifySuccess'),
      });
    },
    onError: (err) => {
      notification.error({
        title: extractErrorMessage(err),
      });
    },
  });

  const handleSearch = () => {
    if (!certificateCode.trim()) {
      notification.error({
        title: t('verifyCertificate:pleaseEnterCertificateCode'),
      });
      return;
    }
    verifyMutation.mutate({ certificate_code: certificateCode.trim() });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleReset = () => {
    setCertificateCode('');
    setVerifyResult(null);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col gap-3">
            <Label htmlFor="certificate_code" className="text-sm font-medium">
              {t('verifyCertificate:certificateCode')}
            </Label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="certificate_code"
                  value={certificateCode}
                  onChange={(e) => setCertificateCode(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={t('verifyCertificate:certificateCodePlaceholder')}
                  className="pl-9"
                  disabled={verifyMutation.isPending}
                />
              </div>
              <Button
                onClick={handleSearch}
                disabled={verifyMutation.isPending || !certificateCode.trim()}
                className="cursor-pointer min-w-[120px]"
              >
                <Search className="h-4 w-4 mr-2" />
                {verifyMutation.isPending
                  ? t('verifyCertificate:searching')
                  : t('verifyCertificate:search')}
              </Button>
              {verifyResult && (
                <Button variant="outline" onClick={handleReset} className="cursor-pointer">
                  {t('verifyCertificate:reset')}
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {verifyMutation.isPending && <VerifyCertificateSkeleton />}

      {verifyResult && !verifyMutation.isPending && (
        <VerifyCertificateResult data={verifyResult} />
      )}
    </div>
  );
}

function VerifyCertificateSkeleton() {
  return (
    <Card>
      <CardContent className="pt-6 space-y-4">
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-40 w-full" />
      </CardContent>
    </Card>
  );
}

export function VerifyCertificateResult({ data }: { data: VerifyCertificateData }) {
  const { t } = useI18n();
  const isValid = data.is_valid;

  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <div className={`p-3 rounded-full ${isValid ? 'bg-green-100' : 'bg-red-100'}`}>
              {isValid ? (
                <ShieldCheck className="h-8 w-8 text-green-600" />
              ) : (
                <ShieldAlert className="h-8 w-8 text-red-600" />
              )}
            </div>
            <div className="flex-1 space-y-2">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-xl font-semibold">
                  {isValid
                    ? t('verifyCertificate:certificateValid')
                    : t('verifyCertificate:certificateInvalid')}
                </h2>
                <Badge
                  variant={isValid ? 'default' : 'destructive'}
                  className={isValid ? 'bg-green-600' : ''}
                >
                  {data.status}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">{data.reason}</p>
              <p className="text-xs text-muted-foreground">
                {t('verifyCertificate:verifiedAt')}: {formatVietnamDate(data.verified_at)}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardContent className="pt-6 space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <FileText className="h-4 w-4" />
              {t('verifyCertificate:certificateInformation')}
            </h3>
            <InfoRow
              label={t('verifyCertificate:certificateCode')}
              value={data.certificate_code}
              mono
            />
            <InfoRow label={t('verifyCertificate:tokenId')} value={data.token_id} mono />
            <InfoRow
              label={t('verifyCertificate:issuedAt')}
              value={formatVietnamDate(data.issued_at)}
            />
            <InfoRow
              label={t('verifyCertificate:expiresAt')}
              value={formatVietnamDate(data.expires_at)}
            />
            <InfoRow
              label={t('verifyCertificate:revokedAt')}
              value={data.revoked_at ? formatVietnamDate(data.revoked_at) : '—'}
            />
            <InfoRow label="Document Hash" value={data.document_hash} mono truncate />
            <div className="flex flex-col gap-2 pt-2 border-t">
              <a
                href={data.document_uri}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-600 hover:underline flex items-center gap-1"
              >
                <ExternalLink className="h-3 w-3" />
                {t('verifyCertificate:viewDocument')}
              </a>
              <a
                href={data.metadata_uri}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-600 hover:underline flex items-center gap-1"
              >
                <ExternalLink className="h-3 w-3" />
                {t('verifyCertificate:viewMetadata')}
              </a>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6 space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <Hash className="h-4 w-4" />
              {t('verifyCertificate:walletInformation')}
            </h3>
            <InfoRow
              label={t('verifyCertificate:issuerWallet')}
              value={data.issuer_wallet_address}
              mono
              truncate
            />
            <InfoRow
              label={t('verifyCertificate:holderWallet')}
              value={data.holder_wallet_address}
              mono
              truncate
            />
            <div className="pt-2 border-t">
              <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                {t('verifyCertificate:blockchainStatus')}
              </h4>
              <InfoRow
                label={t('verifyCertificate:status')}
                value={
                  <Badge
                    variant={
                      data.on_chain.status_label === 'Active' ? 'default' : 'destructive'
                    }
                  >
                    {data.on_chain.status_label}
                  </Badge>
                }
              />
              <InfoRow
                label="Certificate Code Hash"
                value={data.on_chain.certificate_code_hash}
                mono
                truncate
              />
              <InfoRow label="Document Hash" value={data.on_chain.document_hash} mono truncate />
            </div>
          </CardContent>
        </Card>
      </div>

      {data.mismatches && data.mismatches.length > 0 && (
        <Card>
          <CardContent className="pt-6">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <XCircle className="h-4 w-4 text-red-500" />
              {t('verifyCertificate:mismatchWarning', { count: data.mismatches.length })}
            </h3>
            <ul className="space-y-2">
              {data.mismatches.map((mismatch, idx) => (
                <li key={idx} className="text-sm text-red-600 flex items-start gap-2">
                  <XCircle className="h-4 w-4 mt-0.5 shrink-0" />
                  <span>{mismatch}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {(!data.mismatches || data.mismatches.length === 0) && isValid && (
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 text-green-600">
              <CheckCircle2 className="h-5 w-5" />
              <span className="font-medium">{t('verifyCertificate:dataMatched')}</span>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function InfoRow({
  label,
  value,
  mono = false,
  truncate = false,
}: {
  label: string;
  value: React.ReactNode;
  mono?: boolean;
  truncate?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span
        className={`text-sm ${mono ? 'font-mono' : ''} ${truncate ? 'truncate' : ''}`}
        title={typeof value === 'string' ? value : undefined}
      >
        {value}
      </span>
    </div>
  );
}
