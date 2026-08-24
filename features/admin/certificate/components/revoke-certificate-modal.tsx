'use client';

import React from 'react';
import { useTranslation } from 'react-i18next';
import { Loader2, XCircle, AlertTriangle } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useRevokeCertificate } from '@/hooks/use-certificate';
import { notification } from 'antd';

interface RevokeCertificateModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tokenId: string;
  certificateCode?: string;
  onSuccess?: () => void;
}

export function RevokeCertificateModal({
  open,
  onOpenChange,
  tokenId,
  certificateCode,
  onSuccess,
}: RevokeCertificateModalProps) {
  const { t } = useTranslation();
  const [reason, setReason] = React.useState('');

  const revokeMutation = useRevokeCertificate({
    onSuccess: (data) => {
      notification.success({
        title: t('certificates:revokeSuccess'),
        description: t('certificates:revokeSuccessDescription'),
      });
      setReason('');
      onOpenChange(false);
      onSuccess?.();
    },
    onError: (error: Error) => {
      notification.error({
        title: t('certificates:revokeFailed'),
        description: error.message || t('certificates:revokeFailedDescription'),
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!reason.trim()) {
      notification.error({
        title: t('certificates:validationError'),
        description: t('certificates:reasonRequired'),
      });
      return;
    }

    revokeMutation.mutate({
      token_id: tokenId,
      reason: reason.trim(),
    });
  };

  const handleClose = () => {
    if (!revokeMutation.isPending) {
      setReason('');
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-destructive/10">
              <XCircle className="h-6 w-6 text-destructive" />
            </div>
            <div className="flex-1">
              <DialogTitle className="text-xl">
                {t('certificates:revokeCertificateTitle')}
              </DialogTitle>
              <DialogDescription className="text-sm mt-1">
                {t('certificates:revokeCertificateDescription')}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Warning Banner */}
          <div className="rounded-lg border-2 border-amber-500/30 bg-amber-50 dark:bg-amber-950/20 p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-500 shrink-0 mt-0.5" />
              <div className="space-y-1 text-sm">
                <p className="font-semibold text-amber-900 dark:text-amber-200">
                  {t('certificates:revokeWarning')}
                </p>
                <p className="text-amber-800 dark:text-amber-300">
                  {t('certificates:revokeWarningDescription')}
                </p>
              </div>
            </div>
          </div>

          {/* Certificate Info */}
          <div className="rounded-lg border bg-muted/30 p-4 space-y-2">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground font-medium">{t('certificates:tokenId')}</p>
                <p className="font-semibold font-mono">#{tokenId}</p>
              </div>
              {certificateCode && (
                <div>
                  <p className="text-muted-foreground font-medium">
                    {t('certificates:certificateCode')}
                  </p>
                  <p className="font-semibold font-mono text-xs break-all">{certificateCode}</p>
                </div>
              )}
            </div>
          </div>

          {/* Reason Input */}
          <div className="space-y-2">
            <Label htmlFor="reason" className="text-sm font-semibold">
              {t('certificates:revocationReason')} <span className="text-destructive">*</span>
            </Label>
            <Textarea
              id="reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder={t('certificates:revocationReasonPlaceholder')}
              disabled={revokeMutation.isPending}
              className="min-h-[120px] resize-none"
              required
            />
            <p className="text-xs text-muted-foreground">
              {t('certificates:revocationReasonHint')}
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-3 justify-end pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={revokeMutation.isPending}
            >
              {t('certificates:cancel')}
            </Button>
            <Button
              type="submit"
              variant="destructive"
              disabled={revokeMutation.isPending || !reason.trim()}
            >
              {revokeMutation.isPending ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  {t('certificates:revoking')}
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4 mr-2" />
                  {t('certificates:revokeCertificate')}
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
