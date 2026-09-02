'use client';

import * as React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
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
import { Search, Plus, RefreshCw, Trash2, Edit } from 'lucide-react';
import { useUsers, useCreateUser, useDeleteUser, useUpdateUser } from '@/hooks';
import { extractErrorMessage } from '@/lib/errors';
import { Avatar, message } from 'antd';
import type { ListUsersResponse } from '@/types';
import { GenericPagination } from '@/components/layout/GenericPagination';
import { useI18n } from '@/hooks/useI18n';
import { ModalDelete } from '@/components/ui/modal-delete';
import { DatePicker } from '@/components/ui/date-picker';
import { formatVietnamDateOnly } from '@/lib';
import { useAuthStore } from '@/stores';

const roleColors: Record<
  string,
  'default' | 'secondary' | 'destructive' | 'outline' | 'success' | 'warning'
> = {
  student: 'default',
  school_admin: 'warning',
  super_admin: 'destructive',
};

const roleLabelKeys: Record<string, string> = {
  student: 'users:role_student',
  school_admin: 'users:role_school_admin',
  super_admin: 'users:role_super_admin',
};

type UserFormData = {
  name: string;
  email: string;
  phone: string;
  password: string;
  birth_day: string;
  gender: 'male' | 'female' | 'other';
  role: 'student' | 'school_admin' | 'super_admin';
  organization_id: number;
  wallet_address: string;
  user_code: string;
};

const emptyForm = (organization_id: number): UserFormData => ({
  name: '',
  email: '',
  phone: '',
  password: '',
  birth_day: '',
  gender: 'male',
  role: 'student',
  organization_id,
  wallet_address: '',
  user_code: '',
});

export function UserList() {
  const { t } = useI18n();
  const [search, setSearch] = React.useState('');
  const [currentPage, setCurrentPage] = React.useState(1);
  const [pageSize] = React.useState(10);
  const currentUser = useAuthStore((state) => state.user);

  const [isCreateOpen, setIsCreateOpen] = React.useState(false);
  const [editingUser, setEditingUser] = React.useState<ListUsersResponse['items'][number] | null>(null);
  const [userToDelete, setUserToDelete] = React.useState<ListUsersResponse['items'][number] | null>(null);

  const [createForm, setCreateForm] = React.useState<UserFormData>(() =>
    emptyForm(currentUser?.organization_id ?? 1)
  );
  const [createDateBirthDay, setCreateDateBirthDay] = React.useState<Date | undefined>(undefined);

  const [editForm, setEditForm] = React.useState<UserFormData>(() =>
    emptyForm(currentUser?.organization_id ?? 1)
  );
  const [editDateBirthDay, setEditDateBirthDay] = React.useState<Date | undefined>(undefined);

  const debouncedSearch = useDebounce(search, 300);

  const {
    data: usersData,
    isLoading,
    isFetching,
    refetch,
  } = useUsers({
    page: currentPage,
    pageSize,
    keyword: debouncedSearch,
  });

  const createMutation = useCreateUser({
    onSuccess: () => {
      setIsCreateOpen(false);
      setCreateForm(emptyForm(currentUser?.organization_id ?? 1));
      setCreateDateBirthDay(undefined);
      refetch();
      message.success(t('users:createUserSuccess'));
    },
    onError: (err) => {
      message.error(extractErrorMessage(err));
    },
  });

  const updateMutation = useUpdateUser({
    onSuccess: () => {
      setEditingUser(null);
      setEditForm(emptyForm(currentUser?.organization_id ?? 1));
      setEditDateBirthDay(undefined);
      refetch();
      message.success(t('users:updateUserSuccess'));
    },
    onError: (err) => {
      message.error(extractErrorMessage(err));
    },
  });

  const deleteMutation = useDeleteUser({
    onError: (err) => {
      message.error(extractErrorMessage(err));
    },
  });

  const handleEditClick = (user: ListUsersResponse['items'][number]) => {
    setEditingUser(user);
    setEditForm({
      name: user.name ?? '',
      email: user.email ?? '',
      phone: user.phone ?? '',
      password: '',
      birth_day: user.birth_day ?? '',
      gender: ((user.gender as 'male' | 'female' | 'other') ?? 'male'),
      role: user.role ?? 'student',
      organization_id: user.organization_id ?? currentUser?.organization_id ?? 1,
      wallet_address: user.wallet_address ?? '',
      user_code: user.user_code ?? '',
    });
    if (user.birth_day) {
      const parsed = new Date(user.birth_day);
      setEditDateBirthDay(isNaN(parsed.getTime()) ? undefined : parsed);
    } else {
      setEditDateBirthDay(undefined);
    }
  };

  const items: ListUsersResponse['items'] = usersData?.items ?? [];

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={t('users:searchUsers')}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="pl-9"
          />
        </div>

        <div className="flex gap-2 w-full sm:w-auto">
          <Button className="cursor-pointer" variant="outline" size="sm" onClick={() => refetch()} disabled={isFetching}>
            <RefreshCw className={`h-4 w-4 mr-2 ${isFetching ? 'animate-spin' : ''}`} />
            {t('users:refresh')}
          </Button>

          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="bg-sidebar-active text-white cursor-pointer">
                <Plus className="h-4 w-4 mr-2" />
                {t('users:addUser')}
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t('users:addUserDialogTitle')}</DialogTitle>
                <DialogDescription>{t('users:addUserDialogDescription')}</DialogDescription>
              </DialogHeader>
              <UserFormFields
                form={createForm}
                setForm={setCreateForm}
                dateBirthDay={createDateBirthDay}
                setDateBirthDay={setCreateDateBirthDay}
                showPassword
                action='create'
              />
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreateOpen(false)}>
                  {t('users:cancel')}
                </Button>
                <Button
                  onClick={() =>
                    createMutation.mutate({
                      name: createForm.name,
                      email: createForm.email,
                      password: createForm.password,
                      phone: createForm.phone,
                      birth_day: createForm.birth_day,
                      gender: createForm.gender,
                      role: createForm.role,
                      organization_id: createForm.organization_id,
                      wallet_address: createForm.wallet_address,
                      user_code: createForm.user_code,
                    })
                  }
                  disabled={
                    !createForm.name ||
                    !createForm.email ||
                    !createForm.password ||
                    createMutation.isPending
                  }
                  isLoading={createMutation.isPending}
                >
                  {t('users:createUser')}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog
            open={editingUser !== null}
            onOpenChange={(open) => !open && setEditingUser(null)}
          >
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t('users:editUserDialogTitle')}</DialogTitle>
                <DialogDescription>{t('users:editUserDialogDescription')}</DialogDescription>
              </DialogHeader>
              <UserFormFields
                form={editForm}
                setForm={setEditForm}
                dateBirthDay={editDateBirthDay}
                setDateBirthDay={setEditDateBirthDay}
                showPassword={false}
                action='update'
              />
              <DialogFooter>
                <Button variant="outline" onClick={() => setEditingUser(null)}>
                  {t('users:cancel')}
                </Button>
                <Button
                  onClick={() => {
                    if (!editingUser) return;
                    updateMutation.mutate({
                      id: String(editingUser.id),
                      payload: {
                        name: editForm.name,
                        phone: editForm.phone,
                        birth_day: editForm.birth_day,
                        gender: editForm.gender,
                        role: editForm.role,
                        wallet_address: editForm.wallet_address,
                        user_code: editForm.user_code,
                      },
                    });
                  }}
                  disabled={!editForm.name || updateMutation.isPending}
                  isLoading={updateMutation.isPending}
                >
                  {t('users:saveUser')}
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
                <TableHead className="w-[80px]">{t('users:code')}</TableHead>
                <TableHead className="w-[80px]">{t('users:avatar')}</TableHead>
                <TableHead>{t('users:fullName')}</TableHead>
                <TableHead>{t('users:email')}</TableHead>
                <TableHead className="w-[160px]">{t('users:role')}</TableHead>
                <TableHead className="w-[100px] text-center">{t('users:actions')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[...Array(5)].map((_, i) => (
                <TableRow key={i}>
                  <TableCell>
                    <Skeleton className="h-5 w-10" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-5 w-10" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-5 w-32" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-5 w-48" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-5 w-16" />
                  </TableCell>
                  <TableCell className="text-right flex gap-2">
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
            <p className="text-muted-foreground">{t('users:noUsersYet')}</p>
          </CardContent>
        </Card>
      ) : (
        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[80px]">{t('users:code')}</TableHead>
                <TableHead className="w-[80px]">{t('users:avatar')}</TableHead>
                <TableHead>{t('users:fullName')}</TableHead>
                <TableHead>{t('users:email')}</TableHead>
                <TableHead className="w-[160px]">{t('users:role')}</TableHead>
                <TableHead className="w-[100px] text-center">{t('users:actions')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">{user.id}</TableCell>
                  <TableCell>
                    <Avatar src={user.avatar ?? undefined} alt={user.name} size={32}>
                      {user.name?.charAt(0)?.toUpperCase() ?? '?'}
                    </Avatar>
                  </TableCell>
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell className="text-muted-foreground">{user.email}</TableCell>
                  <TableCell>
                    <Badge className="bg-sidebar-active text-white" variant={roleColors[user.role]}>
                      {roleLabelKeys[user.role] ? t(roleLabelKeys[user.role]) : user.role}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center flex gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      disabled={deleteMutation.isPending || updateMutation.isPending}
                      className="cursor-pointer"
                      onClick={() => handleEditClick(user)}
                    >
                      <Edit className="h-4 w-4 text-orange-500" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setUserToDelete(user)}
                      disabled={deleteMutation.isPending}
                      className="cursor-pointer text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {usersData && usersData.totalItem > 0 && (
        <GenericPagination
          currentPage={usersData?.page ?? 1}
          totalPages={usersData?.totalPage ?? 1}
          totalItems={usersData?.totalItem ?? 0}
          showFirstLast={false}
          showPageInfo={false}
          pageSize={pageSize}
          onPageChange={setCurrentPage}
          showTotal={true}
          className="flex-col gap-6"
        />
      )}

      <ModalDelete
        open={userToDelete !== null}
        onOpenChange={(open) => !open && setUserToDelete(null)}
        title={t('users:deleteUserDialogTitle')}
        description={t('users:deleteUserConfirmation').replace('{name}', userToDelete?.name ?? '')}
        cancelText={t('users:cancel')}
        confirmText={t('users:deleteUser')}
        isLoading={deleteMutation.isPending}
        onConfirm={() => {
          if (userToDelete) {
            deleteMutation.mutate(String(userToDelete.id));
          }
        }}
      />
    </div>
  );
}

type UserFormFieldsProps = {
  form: UserFormData;
  setForm: React.Dispatch<React.SetStateAction<UserFormData>>;
  dateBirthDay: Date | undefined;
  setDateBirthDay: React.Dispatch<React.SetStateAction<Date | undefined>>;
  showPassword: boolean;
  action: 'create' | 'update';
};

function UserFormFields({
  form,
  setForm,
  dateBirthDay,
  setDateBirthDay,
  showPassword,
  action
}: UserFormFieldsProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-4 py-4">
      <div className="space-y-2">
        <Label htmlFor="name">{t('users:fullName')}</Label>
        <Input
          id="name"
          value={form.name}
          onChange={(event) =>
            setForm({ ...form, name: (event.target as HTMLInputElement).value })
          }
          placeholder={t('users:fullNamePlaceholder')}
        />
      </div>
      <div className="space-y-2">
          <Label htmlFor="email">{t('users:email')}</Label>
          <Input
            disabled={action === 'update'}
            id="email"
            type="email"
            value={form.email}
            onChange={(event) =>
              setForm({ ...form, email: (event.target as HTMLInputElement).value })
            }
            placeholder={t('users:emailPlaceholder')}
          />
        </div>
      <div className="flex flex-row gap-2">
        {showPassword && (
          <div className="space-y-2 w-full">
            <Label htmlFor="password">{t('users:password')}</Label>
            <Input
              id="password"
              type="password"
              value={form.password}
              onChange={(event) =>
                setForm({ ...form, password: (event.target as HTMLInputElement).value })
              }
              placeholder={t('users:passwordPlaceholder')}
            />
          </div>
        )}
        <div className="space-y-2 w-full">
          <Label htmlFor="phone">{t('users:phone')}</Label>
          <Input
            id="phone"
            value={form.phone}
            onChange={(event) =>
              setForm({ ...form, phone: (event.target as HTMLInputElement).value })
            }
            placeholder={t('users:phonePlaceholder')}
          />
        </div>
      </div>
      <div className="flex flex-row gap-2">
        <div className="space-y-2 w-full">
          <Label htmlFor="birth_day">{t('users:birthDay')}</Label>
          <DatePicker
            id="birth_day"
            value={dateBirthDay}
            disablePast={false}
            disableFuture={true}
            onChange={(date) => {
              setDateBirthDay(date);
              if (date) {
                setForm({ ...form, birth_day: formatVietnamDateOnly(date) });
              } else {
                setForm({ ...form, birth_day: '' });
              }
            }}
            placeholder={t('users:birthDayPlaceholder')}
          />
        </div>
        <div className="space-y-2 w-full">
          <Label htmlFor="gender">{t('users:gender')}</Label>
          <select
            id="gender"
            value={form.gender}
            onChange={(e) =>
              setForm({ ...form, gender: e.target.value as 'male' | 'female' | 'other' })
            }
            className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
          >
            <option value="male">{t('users:gender_male')}</option>
            <option value="female">{t('users:gender_female')}</option>
            <option value="other">{t('users:gender_other')}</option>
          </select>
        </div>
      </div>
      <div className="flex flex-row gap-2">
        <div className="space-y-2 w-full">
          <Label htmlFor="role">{t('users:role')}</Label>
          <select
            id="role"
            value={form.role}
            onChange={(e) =>
              setForm({
                ...form,
                role: e.target.value as 'student' | 'school_admin' | 'super_admin',
              })
            }
            className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
          >
            <option value="student">{t('users:role_student')}</option>
            <option value="school_admin">{t('users:role_school_admin')}</option>
            <option value="super_admin">{t('users:role_super_admin')}</option>
          </select>
        </div>
        <div className="space-y-2 w-full">
          <Label htmlFor="user_code">{t('users:userCode')}</Label>
          <Input
            disabled={action === 'update'}
            id="user_code"
            value={form.user_code}
            onChange={(event) =>
              setForm({ ...form, user_code: (event.target as HTMLInputElement).value })
            }
            placeholder={t('users:userCodePlaceholder')}
          />
        </div>
        <div className="space-y-2 w-full">
          <Label htmlFor="wallet_address">{t('users:walletAddress')}</Label>
          <Input
            disabled={action === 'update'}
            id="wallet_address"
            value={form.wallet_address}
            onChange={(event) =>
              setForm({ ...form, wallet_address: (event.target as HTMLInputElement).value })
            }
            placeholder={t('users:walletAddressPlaceholder')}
          />
        </div>
      </div>
    </div>
  );
}