'use client';
import * as React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useDebounce } from '@/hooks/use-debounce';
import { Search, Plus, RefreshCw, Eye, Download, InfoIcon, BadgeX } from 'lucide-react';
import { useDeleteUser } from '@/hooks';
import { extractErrorMessage } from '@/lib/errors';
import { message, notification } from 'antd';
import { GenericPagination } from '@/components/layout/GenericPagination';
import { useI18n } from '@/hooks/useI18n';
import { useCertificateHistory } from '@/hooks/use-certificate-history';
import { CertificateHistoryEvent } from '@/types/certificateHistory';
import { formatVietnamDate, formatVietnamDateOnly } from '@/lib';
import { UserSelect } from '.';
import { useCreateCertificate } from '@/hooks/use-certificate';
import { CertificateDetailModal } from './certificate-detail-modal';
import { RevokeCertificateModal } from './revoke-certificate-modal';
import { DatePicker } from '@/components/ui/date-picker';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CertificateHistoryEventType } from '@/types/certificate';

const PINATA_GATEWAY = 'https://lavender-hollow-yak-968.mypinata.cloud';

const resolveDocumentUri = (uri?: string | null): string | null => {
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

export function CertificateList() {
  const { t, isHydrated } = useI18n();
  const [search, setSearch] = React.useState('');
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = React.useState(false);
  const [isRevokeModalOpen, setIsRevokeModalOpen] = React.useState(false);
  const [selectedCertificateCode, setSelectedCertificateCode] = React.useState<string | null>(null);
  const [selectedTokenId, setSelectedTokenId] = React.useState<string>('');
  const [currentPage, setCurrentPage] = React.useState(1);
  const [limit] = React.useState(10);
  const [dateExpiresAt, setDateExpiresAt] = React.useState<Date | undefined>(new Date());
  const [dateIssueDate, setDateIssueDate] = React.useState<Date | undefined>(new Date());
  const [statusFilterCertificate, setStatusFilterCertificate] = React.useState<
    CertificateHistoryEventType | 'all'
  >('all');

  const classificationOptions = React.useMemo(
    () => [
      { label: t('certificates:classification_good'), value: 'Good' },
      { label: t('certificates:classification_average'), value: 'Average' },
      { label: t('certificates:classification_fair'), value: 'Fair' },
    ],
    [t]
  );

  const degreeTypeOptions = React.useMemo(
    () => [
      { label: t('certificates:degreeType_bachelor'), value: 'Bachelor' },
      { label: t('certificates:degreeType_engineer'), value: 'Engineer' },
      { label: t('certificates:degreeType_master'), value: 'Master' },
      { label: t('certificates:degreeType_doctorate'), value: 'Doctorate' },
    ],
    [t]
  );

  const issue_date = new Date().toISOString().split('T')[0];

  const [newUser, setNewUser] = React.useState({
    holder_user_id: '',
    certificate_code: 'CERT-DHTL-2028-1001',
    expires_at: '',
    certificate_metadata: {
      holder_full_name: '',
      student_code: '',
      program_name: '',
      major: '',
      degree_type: '',
      classification: '',
      gpa: '',
      graduation_year: '2026',
      issue_decision_number: 'QD-1001-2028',
      issue_date: issue_date,
    },
  });

  const debouncedSearch = useDebounce(search, 300);
  const trimmedSearch = debouncedSearch.trim();

  const {
    data: certificate,
    isLoading,
    isFetching,
    refetch,
  } = useCertificateHistory({
    page: currentPage,
    limit,
    ...(trimmedSearch ? { keyword: trimmedSearch } : {}),
    ...(statusFilterCertificate !== 'all' ? { type: statusFilterCertificate } : {}),
  });

  const certificateHistory = certificate?.data?.events ?? [];

  const createMutation = useCreateCertificate({
    onSuccess: () => {
      setIsDialogOpen(false);
      setNewUser({
        holder_user_id: '',
        certificate_code: 'CERT-DHTL-2028-1001',
        expires_at: '',
        certificate_metadata: {
          holder_full_name: '',
          student_code: '',
          program_name: '',
          major: '',
          degree_type: '',
          classification: '',
          gpa: '',
          graduation_year: '2026',
          issue_decision_number: 'QD-1001-2028',
          issue_date: issue_date,
        },
      });
      refetch();
      notification.success({
        title: t('certificates:createCertificateSuccess'),
      });
    },
    onError: (err) => {
      notification.error({
        title: extractErrorMessage(err),
      });
    },
  });

  const items: CertificateHistoryEvent[] = certificateHistory ?? [];

  if (!isHydrated) {
    return (
      <div className="space-y-4">
        <div className="h-10 w-full sm:w-72 rounded-md bg-muted animate-pulse" />
        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                {Array.from({ length: 6 }).map((_, i) => (
                  <TableHead key={i}>
                    <Skeleton className="h-5 w-24" />
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {[...Array(5)].map((_, i) => (
                <TableRow key={i}>
                  {Array.from({ length: 6 }).map((__, j) => (
                    <TableCell key={j}>
                      <Skeleton className="h-5 w-full" />
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    );
  }
  ('Check newUser: ', newUser);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={t('certificates:searchCertificates')}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="pl-9"
          />
        </div>

        <div className="flex gap-2 items-center w-full sm:w-auto">
          <Select
            value={statusFilterCertificate}
            onValueChange={(value) =>
              setStatusFilterCertificate(value as CertificateHistoryEventType | 'all')
            }
          >
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder={t('campaigns:status')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{'Tất cả '}</SelectItem>
              <SelectItem value="Issued">{'Đã cấp chứng chỉ '}</SelectItem>
              <SelectItem value="Revoked">{'Đã thu hồi chứng chỉ '}</SelectItem>
            </SelectContent>
          </Select>
          <Button
            className="cursor-pointer h-[40px]"
            variant="outline"
            size="sm"
            onClick={() => refetch()}
            disabled={isFetching}
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${isFetching ? 'animate-spin' : ''}`} />
            {t('certificates:refresh')}
          </Button>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="bg-sidebar-active text-white cursor-pointer h-[40px]">
                <Plus className="h-4 w-4 mr-2" />
                {t('certificates:addCertificate')}
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t('certificates:addCertificateDialogTitle')}</DialogTitle>
                <DialogDescription>
                  {t('certificates:addCertificateDialogDescription')}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <UserSelect
                  onChange={(user) => {
                    setNewUser((prev) => ({
                      ...prev,
                      holder_user_id: user ? String(user.id) : '',
                      certificate_metadata: {
                        ...prev.certificate_metadata,
                        holder_full_name: user?.name ?? '',
                        student_code: user?.student_code ?? '',
                      },
                    }));
                  }}
                />
                <div className="flex flex-row gap-2">
                  <div className="flex flex-col gap-2 w-full">
                    <Label htmlFor="name">{t('certificates:certificateCodeLabel')}</Label>
                    <Input
                      id="certificate_code"
                      value={newUser.certificate_code}
                      onChange={(event) =>
                        setNewUser({ ...newUser, certificate_code: event.target.value })
                      }
                      placeholder={t('certificates:certificateCodePlaceholder')}
                    />
                  </div>
                  <div className="flex flex-col gap-2 w-full">
                    <Label htmlFor="name">{t('certificates:issueDecisionNumberLabel')}</Label>
                    <Input
                      id="issue_decision_number"
                      value={newUser.certificate_metadata.issue_decision_number}
                      onChange={(event) =>
                        setNewUser({
                          ...newUser,
                          certificate_metadata: {
                            ...newUser.certificate_metadata,
                            issue_decision_number: event.target.value,
                          },
                        })
                      }
                      placeholder={t('certificates:issueDecisionNumberPlaceholder')}
                    />
                  </div>
                </div>
                <div className="flex flex-row gap-2">
                  <div className="flex flex-col gap-2 w-full">
                    <Label htmlFor="name">{t('certificates:holderFullNameLabel')}</Label>
                    <Input
                      id="holder_full_name"
                      disabled={true}
                      value={newUser.certificate_metadata.holder_full_name}
                      onChange={(event) =>
                        setNewUser({
                          ...newUser,
                          certificate_metadata: {
                            ...newUser.certificate_metadata,
                            holder_full_name: event.target.value,
                          },
                        })
                      }
                      placeholder={t('certificates:holderFullNamePlaceholder')}
                    />
                  </div>
                  <div className="flex flex-col gap-2 w-full">
                    <Label htmlFor="name">{t('certificates:studentCodeLabel')}</Label>
                    <Input
                      id="student_code"
                      disabled={true}
                      value={newUser.certificate_metadata.student_code}
                      onChange={(event) =>
                        setNewUser({
                          ...newUser,
                          certificate_metadata: {
                            ...newUser.certificate_metadata,
                            student_code: event.target.value,
                          },
                        })
                      }
                      placeholder={t('certificates:studentCodePlaceholder')}
                    />
                  </div>
                </div>
                <div className="flex flex-row gap-2">
                  <div className="flex flex-col gap-2 w-full">
                    <Label htmlFor="name">{t('certificates:programNameLabel')}</Label>
                    <Input
                      id="program_name"
                      value={newUser.certificate_metadata.program_name}
                      onChange={(event) =>
                        setNewUser({
                          ...newUser,
                          certificate_metadata: {
                            ...newUser.certificate_metadata,
                            program_name: event.target.value,
                          },
                        })
                      }
                      placeholder={t('certificates:programNamePlaceholder')}
                    />
                  </div>
                  <div className="flex flex-col gap-2 w-full">
                    <Label htmlFor="name">{t('certificates:majorLabel')}</Label>
                    <Input
                      id="major"
                      value={newUser.certificate_metadata.major}
                      onChange={(event) =>
                        setNewUser({
                          ...newUser,
                          certificate_metadata: {
                            ...newUser.certificate_metadata,
                            major: event.target.value,
                          },
                        })
                      }
                      placeholder={t('certificates:majorPlaceholder')}
                    />
                  </div>
                </div>
                <div className="flex flex-row gap-2">
                  <div className="space-y-2 w-full">
                    <Label htmlFor="classification">{t('certificates:classificationLabel')}</Label>
                    <select
                      id="classification"
                      value={newUser.certificate_metadata.classification || ''}
                      onChange={(e) =>
                        setNewUser({
                          ...newUser,
                          certificate_metadata: {
                            ...newUser.certificate_metadata,
                            classification: e.target.value,
                          },
                        })
                      }
                      className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                    >
                      <option value="" disabled>
                        {t('certificates:classificationPlaceholder')}
                      </option>
                      {classificationOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2 w-full">
                    <Label htmlFor="classification">{t('certificates:degreeTypeLabel')}</Label>
                    <select
                      id="degree_type"
                      value={newUser.certificate_metadata.degree_type || ''}
                      onChange={(e) =>
                        setNewUser({
                          ...newUser,
                          certificate_metadata: {
                            ...newUser.certificate_metadata,
                            degree_type: e.target.value,
                          },
                        })
                      }
                      className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                    >
                      <option value="" disabled>
                        {t('certificates:degreeTypePlaceholder')}
                      </option>
                      {degreeTypeOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="flex flex-row gap-2">
                  <div className="flex flex-col gap-2 w-full">
                    <Label htmlFor="name">{t('certificates:gpaLabel')}</Label>
                    <Input
                      id="gpa"
                      value={newUser.certificate_metadata.gpa}
                      onChange={(event) =>
                        setNewUser({
                          ...newUser,
                          certificate_metadata: {
                            ...newUser.certificate_metadata,
                            gpa: event.target.value,
                          },
                        })
                      }
                      placeholder={t('certificates:gpaPlaceholder')}
                    />
                  </div>
                  <div className="flex flex-col gap-2 w-full">
                    <Label htmlFor="name">{t('certificates:graduationYearLabel')}</Label>
                    <Input
                      id="graduation_year"
                      value={newUser.certificate_metadata.graduation_year}
                      onChange={(event) =>
                        setNewUser({
                          ...newUser,
                          certificate_metadata: {
                            ...newUser.certificate_metadata,
                            graduation_year: event.target.value,
                          },
                        })
                      }
                      placeholder={t('certificates:graduationYearPlaceholder')}
                    />
                  </div>
                </div>
                <div className="flex flex-row gap-2">
                  <div className="flex flex-col gap-2 w-full">
                    <Label htmlFor="name">{t('certificates:issueDateLabel')}</Label>
                    <DatePicker
                      value={dateIssueDate}
                      onChange={(date) => {
                        setDateIssueDate(date);
                        if (date) {
                          setNewUser({
                            ...newUser,
                            certificate_metadata: {
                              ...newUser.certificate_metadata,
                              issue_date: date.toISOString(),
                            },
                          });
                        }
                      }}
                      placeholder={t('certificates:issueDatePlaceholder')}
                    />
                  </div>
                  <div className="flex flex-col gap-2 w-full">
                    <Label htmlFor="name">{t('certificates:expiryDate')}</Label>
                    <DatePicker
                      value={dateExpiresAt}
                      onChange={(date) => {
                        setDateExpiresAt(date);
                        if (date) {
                          setNewUser({ ...newUser, expires_at: date.toISOString() });
                        }
                      }}
                      placeholder={t('certificates:expiryDatePlaceholder')}
                    />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button
                  disabled={createMutation.isPending}
                  className="cursor-pointer"
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                >
                  {t('certificates:cancel')}
                </Button>
                <Button
                  className="cursor-pointer"
                  onClick={() => {
                    createMutation.mutate({
                      holder_user_id: Number(newUser.holder_user_id),
                      certificate_code: newUser.certificate_code,
                      expires_at: newUser.expires_at,
                      certificate_metadata: {
                        holder_full_name: newUser.certificate_metadata.holder_full_name,
                        student_code: newUser.certificate_metadata.student_code,
                        program_name: newUser.certificate_metadata.program_name,
                        major: newUser.certificate_metadata.major,
                        degree_type: newUser.certificate_metadata.degree_type,
                        classification: newUser.certificate_metadata.classification,
                        gpa: Number(newUser.certificate_metadata.gpa),
                        graduation_year: Number(newUser.certificate_metadata.graduation_year),
                        issue_decision_number: newUser.certificate_metadata.issue_decision_number,
                        issue_date: formatVietnamDateOnly(newUser.certificate_metadata.issue_date),
                      },
                    });
                  }}
                  disabled={
                    !newUser.holder_user_id ||
                    !newUser.certificate_code ||
                    !newUser.expires_at ||
                    !newUser.certificate_metadata.holder_full_name ||
                    !newUser.certificate_metadata.student_code ||
                    !newUser.certificate_metadata.program_name ||
                    !newUser.certificate_metadata.major ||
                    !newUser.certificate_metadata.degree_type ||
                    !newUser.certificate_metadata.classification ||
                    !newUser.certificate_metadata.gpa ||
                    !newUser.certificate_metadata.graduation_year ||
                    !newUser.certificate_metadata.issue_decision_number ||
                    !newUser.certificate_metadata.issue_date ||
                    createMutation.isPending
                  }
                  isLoading={createMutation.isPending}
                >
                  {t('certificates:createCertificate')}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {isLoading ? (
        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[80px]">{t('certificates:code')}</TableHead>
                <TableHead>{t('certificates:certificateCode')}</TableHead>
                <TableHead>{t('certificates:eventType')}</TableHead>
                <TableHead>{t('certificates:issueDate')}</TableHead>
                <TableHead>{t('certificates:expiryDate')}</TableHead>
                <TableHead>{t('certificates:revokeDate')}</TableHead>
                <TableHead className="w-[100px] text-center">{t('certificates:actions')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[...Array(5)].map((_, i) => (
                <TableRow key={i}>
                  <TableCell>
                    <Skeleton className="h-5 w-10" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-5 w-32" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-5 w-24" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-5 w-24" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-5 w-24" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-5 w-24" />
                  </TableCell>
                  <TableCell className="text-right flex gap-2">
                    <Skeleton className="h-8 w-8 ml-auto" />
                    <Skeleton className="h-8 w-8 ml-auto" />
                    <Skeleton className="h-8 w-8 ml-auto" />
                    <Skeleton className="h-8 w-8 ml-auto" />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : items.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">{t('certificates:noCertificatesYet')}</p>
          </CardContent>
        </Card>
      ) : (
        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[80px]">{t('certificates:code')}</TableHead>
                <TableHead>{t('certificates:certificateCode')}</TableHead>
                <TableHead>{t('certificates:eventType')}</TableHead>
                <TableHead>{t('certificates:issueDate')}</TableHead>
                <TableHead>{t('certificates:expiryDate')}</TableHead>
                <TableHead>{t('certificates:revokeDate')}</TableHead>
                <TableHead className="w-[100px] text-center">{t('certificates:actions')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((certificate: CertificateHistoryEvent) => (
                <TableRow key={certificate.event_id}>
                  <TableCell className="font-medium">{certificate.certificate_id}</TableCell>
                  <TableCell className="font-medium">{certificate.certificate_code}</TableCell>
                  <TableCell className="font-medium">
                    {certificate.event_type === 'Issued'
                      ? t('certificates:eventTypeIssued')
                      : certificate.event_type === 'Revoked'
                        ? t('certificates:eventTypeRevoked')
                        : certificate.event_type}
                  </TableCell>
                  <TableCell className="font-medium">
                    {formatVietnamDate(certificate.issue_date)}
                  </TableCell>
                  <TableCell className="font-medium">
                    {formatVietnamDate(certificate.expires_at)}
                  </TableCell>
                  <TableCell className="font-medium">
                    {formatVietnamDate(certificate.revoked_at)}
                  </TableCell>

                  <TableCell className="text-center flex gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        const uri = resolveDocumentUri(certificate.payload?.document_uri);
                        if (uri) window.open(uri, '_blank', 'noopener,noreferrer');
                      }}
                      disabled={!certificate.payload?.document_uri}
                      className="text-destructive hover:text-destructive cursor-pointer"
                    >
                      <Eye className="h-4 w-4 text-black" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={async () => {
                        const uri = resolveDocumentUri(certificate.payload?.document_uri);
                        if (!uri) return;
                        try {
                          const response = await fetch(uri);
                          if (!response.ok) throw new Error('Download failed');
                          const blob = await response.blob();
                          const blobUrl = URL.createObjectURL(blob);
                          const link = document.createElement('a');
                          link.href = blobUrl;
                          link.download = `${certificate.certificate_code || 'certificate'}`;
                          document.body.appendChild(link);
                          link.click();
                          link.remove();
                          URL.revokeObjectURL(blobUrl);
                          notification.success({
                            title: t('certificates:downloadSuccess'),
                          });
                        } catch {
                          window.open(uri, '_blank', 'noopener,noreferrer');
                        }
                      }}
                      disabled={!certificate.payload?.document_uri}
                      className="text-destructive hover:text-destructive cursor-pointer"
                    >
                      <Download className="h-4 w-4 text-black" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        if (certificate.certificate_code) {
                          setSelectedCertificateCode(certificate.certificate_code);
                          setIsDetailModalOpen(true);
                        }
                      }}
                      className="text-destructive hover:text-destructive cursor-pointer"
                    >
                      <InfoIcon className="h-4 w-4 text-black" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        if (certificate.certificate_id && certificate.certificate_code) {
                          setSelectedTokenId(certificate.certificate_id.toString());
                          setSelectedCertificateCode(certificate.certificate_code);
                          setIsRevokeModalOpen(true);
                        }
                      }}
                      className="text-destructive hover:text-destructive cursor-pointer"
                      disabled={certificate.event_type !== 'Issued'}
                    >
                      <BadgeX className="h-4 w-4 text-destructive" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {certificate && certificate.data.pagination.total > 0 && (
        <GenericPagination
          currentPage={certificate.data.pagination.page}
          totalPages={certificate.data.pagination.total_pages}
          totalItems={certificate.data.pagination.total}
          showFirstLast={false}
          showPageInfo={false}
          pageSize={limit}
          onPageChange={setCurrentPage}
          showTotal={true}
          className="flex-col gap-6"
        />
      )}

      <CertificateDetailModal
        open={isDetailModalOpen}
        onOpenChange={setIsDetailModalOpen}
        certificateCode={selectedCertificateCode ?? ''}
      />

      <RevokeCertificateModal
        open={isRevokeModalOpen}
        onOpenChange={setIsRevokeModalOpen}
        tokenId={selectedTokenId}
        certificateCode={selectedCertificateCode ?? ''}
        onSuccess={() => {
          refetch();
        }}
      />
    </div>
  );
}
