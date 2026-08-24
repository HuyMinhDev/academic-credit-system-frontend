'use client';

import * as React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Copy,
  ExternalLink,
  FileText,
  GraduationCap,
  Hash,
  Loader2,
  Shield,
  User,
  Wallet,
  XCircle,
} from 'lucide-react';
import { useI18n } from '@/hooks/useI18n';
import { useLookupCertificate } from '@/hooks/use-certificate';
import { CertificateDetail } from '@/types/certificate';
import { extractErrorMessage } from '@/lib/errors';
import { notification } from 'antd';

const PINATA_GATEWAY = 'https://lavender-hollow-yak-968.mypinata.cloud';

const resolveIpfsUri = (uri?: string | null): string | null => {
  if (!uri) return null;
  const trimmed = uri.trim();
  if (!trimmed) return null;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (trimmed.startsWith('ipfs://')) {
    return `${PINATA_GATEWAY}/ipfs/${trimmed.slice('ipfs://'.length)}`;
  }
  if (trimmed.startsWith('/ipfs/')) {
    return `${PINATA_GATEWAY}${trimmed}`;
  }
  return `${PINATA_GATEWAY}/ipfs/${trimmed}`;
};

const truncateHash = (hash: string, startLength = 6, endLength = 4): string => {
  if (!hash) return '';
  if (hash.length <= startLength + endLength) return hash;
  return `${hash.slice(0, startLength)}...${hash.slice(-endLength)}`;
};

const formatTimestamp = (timestamp: string | number | null | undefined): string => {
  if (!timestamp || timestamp === '0') return '-----';
  const num = typeof timestamp === 'string' ? Number(timestamp) : timestamp;
  if (Number.isNaN(num) || num === 0) return '-----';
  const date = new Date(num * 1000);
  if (Number.isNaN(date.getTime())) return '-----';
  return new Intl.DateTimeFormat('vi-VN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZone: 'Asia/Ho_Chi_Minh',
  }).format(date);
};

const formatDate = (dateString: string | null | undefined): string => {
  if (!dateString) return '-----';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return '-----';
  return new Intl.DateTimeFormat('vi-VN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone: 'Asia/Ho_Chi_Minh',
  }).format(date);
};

interface InfoRowProps {
  readonly label: string;
  readonly value: string | number | null | undefined;
  readonly icon?: React.ReactNode;
  readonly copyable?: boolean;
  readonly href?: string | null;
  readonly monospace?: boolean;
}

function InfoRow({ label, value, icon, copyable, href, monospace }: InfoRowProps) {
  const [copied, setCopied] = React.useState(false);
  const displayValue =
    value === null || value === undefined || value === '' ? '-----' : String(value);

  const handleCopy = async () => {
    if (!copyable || displayValue === '-----') return;
    try {
      await navigator.clipboard.writeText(displayValue);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* ignore clipboard errors */
    }
  };

  return (
    <div className="flex flex-col gap-2 py-3 px-1">
      <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
        {icon && <span className="text-muted-foreground/70">{icon}</span>}
        <span>{label}</span>
      </div>
      <div className="flex items-center gap-2 group">
        {href && displayValue !== '-----' ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 hover:underline inline-flex items-center gap-1.5 break-all font-medium"
          >
            <span className={monospace ? 'font-mono text-xs' : ''}>{displayValue}</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" />
          </a>
        ) : (
          <span
            className={`text-sm break-all ${monospace ? 'font-mono text-xs bg-muted px-2 py-1 rounded' : 'font-medium'} ${
              displayValue === '-----' ? 'text-muted-foreground italic' : 'text-foreground'
            }`}
          >
            {displayValue}
          </span>
        )}
        {copyable && displayValue !== '-----' && (
          <button
            onClick={handleCopy}
            className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-md hover:bg-muted shrink-0"
            aria-label="Copy"
            type="button"
          >
            {copied ? (
              <CheckCircle2 className="h-4 w-4 text-green-600" />
            ) : (
              <Copy className="h-4 w-4 text-muted-foreground" />
            )}
          </button>
        )}
      </div>
    </div>
  );
}

interface SectionProps {
  readonly title: string;
  readonly icon: React.ReactNode;
  readonly children: React.ReactNode;
}

function Section({ title, icon, children }: SectionProps) {
  return (
    <div className="space-y-1">
      <div className="flex items-center gap-2 pb-2">
        <span className="text-primary">{icon}</span>
        <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">{title}</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 divide-y divide-border">
        {children}
      </div>
    </div>
  );
}

interface CertificateDetailModalProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly certificateCode: string;
}

export function CertificateDetailModal({
  open,
  onOpenChange,
  certificateCode,
}: CertificateDetailModalProps) {
  const { t, isHydrated } = useI18n();
  const lookupMutation = useLookupCertificate({
    onError: (err) => {
      notification.error({
        title: extractErrorMessage(err),
      });
    },
  });

  const certificate: CertificateDetail | undefined = lookupMutation.data?.data;

  React.useEffect(() => {
    if (open && certificateCode) {
      lookupMutation.mutate({ certificate_code: certificateCode });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, certificateCode]);

  const handleOpenChange = (next: boolean) => {
    if (!next) {
      lookupMutation.reset();
    }
    onOpenChange(next);
  };

  const status = certificate?.status;
  const statusBadge = (() => {
    if (!status) return null;
    if (status === 'ACTIVE') {
      return (
        <Badge variant="success" className="inline-flex items-center gap-1">
          <CheckCircle2 className="h-3 w-3" />
          {t('certificates:status_active')}
        </Badge>
      );
    }
    if (status === 'EXPIRED') {
      return (
        <Badge variant="warning" className="inline-flex items-center gap-1">
          <AlertCircle className="h-3 w-3" />
          {t('certificates:status_expired')}
        </Badge>
      );
    }
    if (status === 'REVOKED') {
      return (
        <Badge variant="destructive" className="inline-flex items-center gap-1">
          <XCircle className="h-3 w-3" />
          {t('certificates:status_revoked')}
        </Badge>
      );
    }
    return <Badge variant="outline">{status}</Badge>;
  })();

  const documentUri = resolveIpfsUri(certificate?.document_uri);
  const metadataUri = resolveIpfsUri(certificate?.metadata_uri);

  if (!isHydrated) {
    return (
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle>{t('certificates:certificateDetailTitle')}</DialogTitle>
            <DialogDescription>{t('certificates:certificateDetailDescription')}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 overflow-y-auto pr-2">
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-40 w-full" />
            <Skeleton className="h-40 w-full" />
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <div className="flex items-start justify-between gap-4 pr-6">
            <div className="space-y-1.5 flex-1 min-w-0">
              <DialogTitle className="flex items-center gap-2 text-xl">
                <GraduationCap className="h-6 w-6 text-primary shrink-0" />
                <span className="truncate">{t('certificates:certificateDetailTitle')}</span>
              </DialogTitle>
              <DialogDescription className="text-sm">
                {t('certificates:certificateDetailDescription')}
              </DialogDescription>
            </div>
            {statusBadge && <div className="shrink-0 pt-1">{statusBadge}</div>}
          </div>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto pr-2 -mr-2">
          {lookupMutation.isPending ? (
            <div className="flex flex-col items-center justify-center py-16 gap-3">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="text-sm text-muted-foreground">
                {t('certificates:loadingCertificate')}
              </p>
            </div>
          ) : !certificate ? (
            <div className="flex flex-col items-center justify-center py-16 gap-3">
              <AlertCircle className="h-10 w-10 text-muted-foreground/50" />
              <p className="text-sm text-muted-foreground">
                {t('certificates:certificateNotFound')}
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Header summary - Enhanced */}
              <div className="rounded-xl border-2 border-primary/20 bg-gradient-to-br from-primary/5 via-primary/3 to-transparent p-6 space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Hash className="h-5 w-5 text-primary" />
                      </div>
                      <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                        {t('certificates:certificateCode')}
                      </span>
                    </div>
                    <p className="text-xl font-bold font-mono break-all text-foreground pl-1">
                      {certificate.certificate_code}
                    </p>
                  </div>
                  <div className="flex flex-col gap-2 items-end">
                    <div className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                      Token #{certificate.token_id}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-3">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-background/50 border">
                    <div className="p-2 rounded-lg bg-green-500/10">
                      <Calendar className="h-4 w-4 text-green-600 dark:text-green-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-muted-foreground font-medium">
                        {t('certificates:issuedAt')}
                      </p>
                      <p className="text-sm font-semibold truncate">
                        {formatDate(certificate.issued_at)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-lg bg-background/50 border">
                    <div className="p-2 rounded-lg bg-orange-500/10">
                      <Calendar className="h-4 w-4 text-orange-600 dark:text-orange-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-muted-foreground font-medium">
                        {t('certificates:expiresAt')}
                      </p>
                      <p className="text-sm font-semibold truncate">
                        {formatDate(certificate.expires_at)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-lg bg-background/50 border">
                    <div className="p-2 rounded-lg bg-blue-500/10">
                      <Shield className="h-4 w-4 text-blue-600 dark:text-blue-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-muted-foreground font-medium">
                        {t('certificates:status')}
                      </p>
                      <div className="text-sm font-semibold">{statusBadge}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Holder Information */}
              <div className="rounded-lg border bg-card">
                <div className="border-b bg-muted/30 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-md bg-primary/10">
                      <User className="h-4 w-4 text-primary" />
                    </div>
                    <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">
                      {t('certificates:holderInformation')}
                    </h3>
                  </div>
                </div>
                <div className="p-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 divide-y md:divide-y-0 divide-border">
                    <InfoRow
                      label={t('certificates:holderFullName')}
                      value={certificate.metadata.holder_full_name}
                      icon={<User className="h-3.5 w-3.5" />}
                    />
                    <InfoRow
                      label={t('certificates:studentCode')}
                      value={certificate.metadata.student_code}
                      icon={<Hash className="h-3.5 w-3.5" />}
                    />
                    <InfoRow
                      label={t('certificates:programName')}
                      value={certificate.metadata.program_name}
                      icon={<GraduationCap className="h-3.5 w-3.5" />}
                    />
                    <InfoRow label={t('certificates:major')} value={certificate.metadata.major} />
                    <InfoRow
                      label={t('certificates:degreeType')}
                      value={certificate.metadata.degree_type}
                    />
                    <InfoRow
                      label={t('certificates:classification')}
                      value={certificate.metadata.classification}
                    />
                    <InfoRow label={t('certificates:gpa')} value={certificate.metadata.gpa} />
                    <InfoRow
                      label={t('certificates:graduationYear')}
                      value={certificate.metadata.graduation_year}
                    />
                  </div>
                </div>
              </div>

              {/* Certificate Information */}
              <div className="rounded-lg border bg-card">
                <div className="border-b bg-muted/30 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-md bg-primary/10">
                      <FileText className="h-4 w-4 text-primary" />
                    </div>
                    <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">
                      {t('certificates:certificateInformation')}
                    </h3>
                  </div>
                </div>
                <div className="p-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 divide-y md:divide-y-0 divide-border">
                    <InfoRow
                      label={t('certificates:tokenId')}
                      value={certificate.token_id}
                      icon={<Hash className="h-3.5 w-3.5" />}
                      copyable
                    />
                    <InfoRow
                      label={t('certificates:issueDecisionNumber')}
                      value={certificate.metadata.issue_decision_number}
                      icon={<FileText className="h-3.5 w-3.5" />}
                    />
                    <InfoRow
                      label={t('certificates:issueDate')}
                      value={formatDate(certificate.metadata.issue_date)}
                      icon={<Calendar className="h-3.5 w-3.5" />}
                    />
                    <InfoRow
                      label={t('certificates:expiresAt')}
                      value={formatDate(certificate.expires_at)}
                      icon={<Calendar className="h-3.5 w-3.5" />}
                    />
                  </div>
                </div>
              </div>

              {/* Blockchain Information */}
              <div className="rounded-lg border bg-card">
                <div className="border-b bg-muted/30 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-md bg-primary/10">
                      <Shield className="h-4 w-4 text-primary" />
                    </div>
                    <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">
                      {t('certificates:blockchainInformation')}
                    </h3>
                  </div>
                </div>
                <div className="p-4 space-y-4">
                  {/* Hashes */}
                  <div className="space-y-3">
                    <p className="text-xs font-semibold text-muted-foreground uppercase">Hashes</p>
                    <div className="grid grid-cols-1 gap-3">
                      <InfoRow
                        label={t('certificates:certificateCodeHash')}
                        value={certificate.certificate_code_hash}
                        icon={<Hash className="h-3.5 w-3.5" />}
                        copyable
                        monospace
                      />
                      <InfoRow
                        label={t('certificates:documentHash')}
                        value={certificate.document_hash}
                        icon={<Hash className="h-3.5 w-3.5" />}
                        copyable
                        monospace
                      />
                      <InfoRow
                        label={t('certificates:transactionHash')}
                        value={certificate.tx_hash}
                        icon={<Hash className="h-3.5 w-3.5" />}
                        copyable
                        monospace
                      />
                    </div>
                  </div>

                  <Separator />

                  {/* Wallets */}
                  <div className="space-y-3">
                    <p className="text-xs font-semibold text-muted-foreground uppercase">Wallets</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 divide-y md:divide-y-0 divide-border">
                      <InfoRow
                        label={t('certificates:holderWallet')}
                        value={certificate.holder_wallet_address}
                        icon={<Wallet className="h-3.5 w-3.5" />}
                        copyable
                        monospace
                      />
                      <InfoRow
                        label={t('certificates:issuerWallet')}
                        value={certificate.issuer_wallet_address}
                        icon={<Wallet className="h-3.5 w-3.5" />}
                        copyable
                        monospace
                      />
                    </div>
                  </div>

                  <Separator />

                  {/* URIs */}
                  <div className="space-y-3">
                    <p className="text-xs font-semibold text-muted-foreground uppercase">
                      IPFS URIs
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 divide-y md:divide-y-0 divide-border">
                      <InfoRow
                        label={t('certificates:metadataUri')}
                        value={metadataUri ? truncateHash(metadataUri, 30, 8) : null}
                        icon={<ExternalLink className="h-3.5 w-3.5" />}
                        href={metadataUri}
                        monospace
                      />
                      <InfoRow
                        label={t('certificates:documentUri')}
                        value={documentUri ? truncateHash(documentUri, 30, 8) : null}
                        icon={<ExternalLink className="h-3.5 w-3.5" />}
                        href={documentUri}
                        monospace
                      />
                    </div>
                  </div>

                  <Separator />

                  {/* On-chain Timestamps */}
                  <div className="space-y-3">
                    <p className="text-xs font-semibold text-muted-foreground uppercase">
                      On-chain Timestamps
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 divide-y md:divide-y-0 divide-border">
                      <InfoRow
                        label={`${t('certificates:issuedAt')} (Blockchain)`}
                        value={formatTimestamp(certificate.on_chain_issued_at)}
                        icon={<Calendar className="h-3.5 w-3.5" />}
                      />
                      <InfoRow
                        label={`${t('certificates:expiresAt')} (Blockchain)`}
                        value={formatTimestamp(certificate.on_chain_expires_at)}
                        icon={<Calendar className="h-3.5 w-3.5" />}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {certificate.revoked_at && (
                <div className="rounded-lg border-2 border-destructive/30 bg-gradient-to-br from-red-50 to-red-50/50 dark:from-red-950/20 dark:to-red-950/10 overflow-hidden">
                  <div className="bg-destructive/10 border-b border-destructive/20 px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-md bg-destructive/20">
                        <XCircle className="h-4 w-4 text-destructive" />
                      </div>
                      <span className="text-sm font-semibold text-destructive uppercase tracking-wide">
                        {t('certificates:status_revoked')}
                      </span>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 divide-y md:divide-y-0 divide-border">
                      <InfoRow
                        label={t('certificates:revokeDate')}
                        value={formatDate(certificate.revoked_at)}
                        icon={<Calendar className="h-3.5 w-3.5" />}
                      />
                      <InfoRow
                        label="On-chain Revoked At"
                        value={formatTimestamp(certificate.on_chain_revoked_at)}
                        icon={<Calendar className="h-3.5 w-3.5" />}
                      />
                      <InfoRow
                        label="Revocation Reason"
                        value={certificate.revocation_reason}
                        copyable={!!certificate.revocation_reason}
                      />
                      <InfoRow
                        label="Reason Hash"
                        value={certificate.revocation_reason_hash}
                        icon={<Hash className="h-3.5 w-3.5" />}
                        copyable
                        monospace
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        {certificate && (
          <div className="flex items-center justify-between gap-3 pt-4 border-t bg-muted/30 -mx-6 px-6 -mb-6 pb-6">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Shield className="h-3.5 w-3.5" />
              <span>Verified on Blockchain</span>
            </div>
            <div className="flex gap-2">
              {metadataUri && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => window.open(metadataUri, '_blank', 'noopener,noreferrer')}
                  className="hover:bg-primary/10"
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  {t('certificates:viewMetadata')}
                </Button>
              )}
              {documentUri && (
                <Button
                  variant="default"
                  size="sm"
                  onClick={() => window.open(documentUri, '_blank', 'noopener,noreferrer')}
                  className="bg-primary hover:bg-primary/90 text-white"
                >
                  <FileText className="h-4 w-4 mr-2" />
                  {t('certificates:viewDocument')}
                </Button>
              )}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
