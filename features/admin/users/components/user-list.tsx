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
import { useUsers, useCreateUser, useDeleteUser } from '@/hooks';
import { extractErrorMessage } from '@/lib/errors';
import { Avatar, message } from 'antd';
import type { ListUsersResponse } from '@/types';
import { GenericPagination } from '@/components/layout/GenericPagination';
import { useI18n } from '@/hooks/useI18n';
import { ModalDelete } from '@/components/ui/modal-delete';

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

export function UserList() {
  const { t } = useI18n();
  const [search, setSearch] = React.useState('');
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [currentPage, setCurrentPage] = React.useState(1);
  const [pageSize] = React.useState(10);
  const [newUser, setNewUser] = React.useState({
    name: '',
    email: '',
    role: 'student' as 'student' | 'school_admin' | 'super_admin',
  });
  const [userToDelete, setUserToDelete] = React.useState<ListUsersResponse['items'][number] | null>(
    null
  );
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
      setIsDialogOpen(false);
      setNewUser({ name: '', email: '', role: 'student' });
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
          <Button variant="outline" size="sm" onClick={() => refetch()} disabled={isFetching}>
            <RefreshCw className={`h-4 w-4 mr-2 ${isFetching ? 'animate-spin' : ''}`} />
            {t('users:refresh')}
          </Button>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="bg-sidebar-active text-white">
                <Plus className="h-4 w-4 mr-2" />
                {t('users:addUser')}
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t('users:addUserDialogTitle')}</DialogTitle>
                <DialogDescription>{t('users:addUserDialogDescription')}</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="name">{t('users:fullName')}</Label>
                  <Input
                    id="name"
                    value={newUser.name}
                    onChange={(event) =>
                      setNewUser({ ...newUser, name: (event.target as HTMLInputElement).value })
                    }
                    placeholder={t('users:fullNamePlaceholder')}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">{t('users:email')}</Label>
                  <Input
                    id="email"
                    type="email"
                    value={newUser.email}
                    onChange={(event) =>
                      setNewUser({ ...newUser, email: (event.target as HTMLInputElement).value })
                    }
                    placeholder={t('users:emailPlaceholder')}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="role">{t('users:role')}</Label>
                  <select
                    id="role"
                    value={newUser.role}
                    onChange={(e) =>
                      setNewUser({
                        ...newUser,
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
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  {t('users:cancel')}
                </Button>
                <Button
                  onClick={() =>
                    createMutation.mutate({
                      name: newUser.name,
                      email: newUser.email,
                      password: 'changeme',
                      role: newUser.role,
                    })
                  }
                  disabled={!newUser.name || !newUser.email || createMutation.isPending}
                  isLoading={createMutation.isPending}
                >
                  {t('users:createUser')}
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
                      disabled={deleteMutation.isPending}
                      className="text-destructive hover:text-destructive"
                    >
                      <Edit className="h-4 w-4 text-orange-500" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setUserToDelete(user)}
                      disabled={deleteMutation.isPending}
                      className="text-destructive hover:text-destructive"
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
