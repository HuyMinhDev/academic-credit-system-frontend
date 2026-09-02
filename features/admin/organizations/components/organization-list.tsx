'use client';

import * as React from 'react';
import { message } from 'antd';
import { Edit, Plus, RefreshCw, Search, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { ModalDelete } from '@/components/ui/modal-delete';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { GenericPagination } from '@/components/layout/GenericPagination';
import {
  useCreateOrganization,
  useDeleteOrganization,
  useOrganization,
  useOrganizations,
  useUpdateOrganization,
} from '@/hooks';
import { useDebounce } from '@/hooks/use-debounce';
import { useI18n } from '@/hooks/useI18n';
import { extractErrorMessage } from '@/lib/errors';
import type { Organization, UpdateOrganizationPayload } from '@/types';
import { OrganizationFormFields } from './organization-form-fields';
import { emptyOrganizationForm, organizationToForm, type OrganizationFormData } from '../types';

const PAGE_SIZE = 10;

function createEmptyForm(): OrganizationFormData {
  return {
    ...emptyOrganizationForm,
    school_admin: { ...emptyOrganizationForm.school_admin },
  };
}

export function OrganizationList() {
  const { t } = useI18n();
  const [search, setSearch] = React.useState('');
  const [currentPage, setCurrentPage] = React.useState(1);
  const [isCreateOpen, setIsCreateOpen] = React.useState(false);
  const [editingOrganization, setEditingOrganization] = React.useState<Organization | null>(null);
  const [organizationToDelete, setOrganizationToDelete] = React.useState<Organization | null>(null);
  const [createForm, setCreateForm] = React.useState<OrganizationFormData>(createEmptyForm);
  const debouncedSearch = useDebounce(search, 300);
  const editingOrganizationId = editingOrganization ? String(editingOrganization.id) : '';

  const {
    data: organizationsData,
    isLoading,
    isFetching,
    error: organizationsError,
    refetch,
  } = useOrganizations({
    page: currentPage,
    pageSize: PAGE_SIZE,
    keyword: debouncedSearch,
  });

  const {
    data: organizationDetail,
    isFetching: isDetailFetching,
    isError: isDetailError,
    error: detailError,
    dataUpdatedAt: detailUpdatedAt,
  } = useOrganization(editingOrganizationId, {
    enabled: Boolean(editingOrganizationId),
    staleTime: 0,
    refetchOnMount: 'always',
  });

  React.useEffect(() => {
    if (organizationsError) {
      message.error(extractErrorMessage(organizationsError));
    }
  }, [organizationsError]);

  React.useEffect(() => {
    if (detailError) {
      message.error(extractErrorMessage(detailError, t('organizations:loadOrganizationError')));
    }
  }, [detailError, t]);

  const createMutation = useCreateOrganization({
    onSuccess: () => {
      setIsCreateOpen(false);
      setCreateForm(createEmptyForm());
      message.success(t('organizations:createOrganizationSuccess'));
    },
    onError: (error) => {
      message.error(extractErrorMessage(error));
    },
  });

  const updateMutation = useUpdateOrganization({
    onSuccess: () => {
      setEditingOrganization(null);
      message.success(t('organizations:updateOrganizationSuccess'));
    },
    onError: (error) => {
      message.error(extractErrorMessage(error));
    },
  });

  const deleteMutation = useDeleteOrganization({
    onSuccess: () => {
      message.success(t('organizations:deleteOrganizationSuccess'));
    },
    onError: (error) => {
      message.error(extractErrorMessage(error));
    },
  });

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value);
    setCurrentPage(1);
  };

  const handleEditClick = (organization: Organization) => {
    setEditingOrganization(organization);
  };

  const canCreate = Boolean(
    createForm.code.trim() &&
    createForm.name.trim() &&
    createForm.representative_name.trim() &&
    createForm.representative_email.trim() &&
    createForm.school_admin.name.trim() &&
    createForm.school_admin.email.trim() &&
    createForm.school_admin.password
  );

  const items = organizationsData?.items ?? [];
  const editSource =
    organizationDetail?.id === editingOrganization?.id ? organizationDetail : editingOrganization;

  return (
    <div className="space-y-4">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={handleSearchChange}
            placeholder={t('organizations:searchOrganizations')}
            className="pl-9"
          />
        </div>

        <div className="flex w-full gap-2 sm:w-auto">
          <Button
            className="cursor-pointer"
            variant="outline"
            size="sm"
            onClick={() => refetch()}
            disabled={isFetching}
          >
            <RefreshCw className={`mr-2 h-4 w-4 ${isFetching ? 'animate-spin' : ''}`} />
            {t('organizations:refresh')}
          </Button>

          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="cursor-pointer bg-sidebar-active text-white">
                <Plus className="mr-2 h-4 w-4" />
                {t('organizations:addOrganization')}
              </Button>
            </DialogTrigger>
            <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{t('organizations:addOrganizationDialogTitle')}</DialogTitle>
                <DialogDescription>
                  {t('organizations:addOrganizationDialogDescription')}
                </DialogDescription>
              </DialogHeader>
              <OrganizationFormFields
                form={createForm}
                setForm={setCreateForm}
                mode="create"
                idPrefix="create-organization"
              />
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreateOpen(false)}>
                  {t('organizations:cancel')}
                </Button>
                <Button
                  onClick={() =>
                    createMutation.mutate({
                      code: createForm.code,
                      name: createForm.name,
                      address: createForm.address,
                      tax_code: createForm.tax_code,
                      representative_name: createForm.representative_name,
                      representative_email: createForm.representative_email,
                      representative_phone: createForm.representative_phone,
                      is_active: createForm.is_active,
                      school_admin: {
                        name: createForm.school_admin.name,
                        email: createForm.school_admin.email,
                        password: createForm.school_admin.password,
                        phone: createForm.school_admin.phone,
                        wallet_address: createForm.school_admin.wallet_address,
                      },
                    })
                  }
                  disabled={!canCreate || createMutation.isPending}
                  isLoading={createMutation.isPending}
                >
                  {t('organizations:createOrganization')}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog
            open={editingOrganization !== null}
            onOpenChange={(open) => !open && setEditingOrganization(null)}
          >
            {editSource && (
              <OrganizationEditDialogContent
                key={`${editSource.id}-${organizationDetail ? `detail-${detailUpdatedAt}` : 'list'}`}
                organization={editSource}
                isDetailFetching={isDetailFetching}
                isDetailError={isDetailError}
                isPending={updateMutation.isPending}
                onCancel={() => setEditingOrganization(null)}
                onSubmit={(payload) =>
                  updateMutation.mutate({ id: String(editSource.id), payload })
                }
              />
            )}
          </Dialog>
        </div>
      </div>

      {isLoading ? (
        <OrganizationTableSkeleton />
      ) : items.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">{t('organizations:noOrganizationsYet')}</p>
          </CardContent>
        </Card>
      ) : (
        <div className="overflow-x-auto rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[120px]">{t('organizations:code')}</TableHead>
                <TableHead>{t('organizations:name')}</TableHead>
                <TableHead>{t('organizations:representative')}</TableHead>
                <TableHead className="w-[150px]">{t('organizations:phone')}</TableHead>
                <TableHead className="w-[200px]">{t('organizations:status')}</TableHead>
                <TableHead className="w-[100px] text-center">
                  {t('organizations:actions')}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((organization) => (
                <TableRow key={organization.id}>
                  <TableCell className="font-medium">{organization.code}</TableCell>
                  <TableCell className="min-w-60 font-medium">{organization.name}</TableCell>
                  <TableCell className="min-w-64">
                    <div>{organization.representative_name}</div>
                    <div className="text-sm text-muted-foreground">
                      {organization.representative_email}
                    </div>
                  </TableCell>
                  <TableCell>{organization.representative_phone || '-'}</TableCell>
                  <TableCell>
                    <Badge variant={organization.is_active ? 'success' : 'secondary'}>
                      {organization.is_active
                        ? t('organizations:active')
                        : t('organizations:inactive')}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex justify-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="cursor-pointer"
                        disabled={updateMutation.isPending || deleteMutation.isPending}
                        onClick={() => handleEditClick(organization)}
                        aria-label={t('organizations:editOrganizationDialogTitle')}
                      >
                        <Edit className="h-4 w-4 text-orange-500" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="cursor-pointer text-destructive hover:text-destructive"
                        disabled={deleteMutation.isPending}
                        onClick={() => setOrganizationToDelete(organization)}
                        aria-label={t('organizations:deleteOrganization')}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {organizationsData && organizationsData.totalItem > 0 && (
        <GenericPagination
          currentPage={organizationsData.page}
          totalPages={organizationsData.totalPage}
          totalItems={organizationsData.totalItem}
          pageSize={PAGE_SIZE}
          onPageChange={setCurrentPage}
          showFirstLast={false}
          showPageInfo={false}
          showTotal
          className="flex-col gap-6"
        />
      )}

      <ModalDelete
        open={organizationToDelete !== null}
        onOpenChange={(open) => !open && setOrganizationToDelete(null)}
        title={t('organizations:deleteOrganizationDialogTitle')}
        description={t('organizations:deleteOrganizationConfirmation').replace(
          '{name}',
          organizationToDelete?.name ?? ''
        )}
        cancelText={t('organizations:cancel')}
        confirmText={t('organizations:deleteOrganization')}
        isLoading={deleteMutation.isPending}
        onConfirm={() => {
          if (organizationToDelete) {
            deleteMutation.mutate(String(organizationToDelete.id));
          }
        }}
      />
    </div>
  );
}

interface OrganizationEditDialogContentProps {
  organization: Organization;
  isDetailFetching: boolean;
  isDetailError: boolean;
  isPending: boolean;
  onCancel: () => void;
  onSubmit: (payload: UpdateOrganizationPayload) => void;
}

function OrganizationEditDialogContent({
  organization,
  isDetailFetching,
  isDetailError,
  isPending,
  onCancel,
  onSubmit,
}: OrganizationEditDialogContentProps) {
  const { t } = useI18n();
  const [form, setForm] = React.useState<OrganizationFormData>(() =>
    organizationToForm(organization)
  );
  const canUpdate = Boolean(
    form.code.trim() &&
    form.name.trim() &&
    form.representative_name.trim() &&
    form.representative_email.trim()
  );

  return (
    <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto">
      <DialogHeader>
        <DialogTitle>{t('organizations:editOrganizationDialogTitle')}</DialogTitle>
        <DialogDescription>
          {t('organizations:editOrganizationDialogDescription')}
        </DialogDescription>
      </DialogHeader>
      <fieldset disabled={isDetailFetching}>
        <OrganizationFormFields
          form={form}
          setForm={setForm}
          mode="update"
          idPrefix="edit-organization"
        />
      </fieldset>
      <DialogFooter>
        <Button variant="outline" onClick={onCancel}>
          {t('organizations:cancel')}
        </Button>
        <Button
          onClick={() =>
            onSubmit({
              code: form.code,
              name: form.name,
              address: form.address,
              tax_code: form.tax_code,
              representative_name: form.representative_name,
              representative_email: form.representative_email,
              representative_phone: form.representative_phone,
              is_active: form.is_active,
            })
          }
          disabled={!canUpdate || isDetailFetching || isDetailError || isPending}
          isLoading={isPending}
        >
          {t('organizations:saveOrganization')}
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}

function OrganizationTableSkeleton() {
  return (
    <div className="overflow-x-auto rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            {[...Array(6)].map((_, index) => (
              <TableHead key={index}>
                <Skeleton className="h-5 w-20" />
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {[...Array(5)].map((_, rowIndex) => (
            <TableRow key={rowIndex}>
              {[...Array(6)].map((_, cellIndex) => (
                <TableCell key={cellIndex}>
                  <Skeleton className="h-5 w-28" />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
