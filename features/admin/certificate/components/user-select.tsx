'use client';

import * as React from 'react';
import { Check, ChevronsUpDown, Search, X } from 'lucide-react';
import { Avatar } from 'antd';
import { Skeleton } from '@/components/ui/skeleton';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useDebounce } from '@/hooks/use-debounce';
import { useUsers } from '@/hooks';
import { useI18n } from '@/hooks/useI18n';
import { cn } from '@/lib/utils';
import type { ListUsersResponse } from '@/types';

export interface UserItem {
  id: string | number;
  name: string;
  email: string;
  avatar?: string;
  student_code?: string;
}

interface UserSelectProps {
  value?: string | number | null;
  onChange?: (user: UserItem | null) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  excludeIds?: readonly (string | number)[];
  pageSize?: number;
}

export function UserSelect({
  value,
  onChange,
  placeholder,
  disabled = false,
  className,
  excludeIds = [],
  pageSize = 10,
}: Readonly<UserSelectProps>) {
  const { t } = useI18n();
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState('');
  const [selectedUser, setSelectedUser] = React.useState<UserItem | null>(null);

  const debouncedSearch = useDebounce(search, 300);

  const { data: usersData, isLoading } = useUsers(
    {
      page: 1,
      pageSize,
      keyword: debouncedSearch || undefined,
    },
    {
      enabled: open,
    }
  );
  console.log('Check usersData: ', usersData);

  const items = usersData?.items;
  const users = (items ?? []).filter(
    (user: ListUsersResponse['items'][number]) => !excludeIds.includes(user.id)
  );

  const selectedUserData = value
    ? (items?.find((u: ListUsersResponse['items'][number]) => String(u.id) === String(value)) ??
      null)
    : null;

  const displayValue = selectedUser ?? selectedUserData;

  const handleSelect = (user: ListUsersResponse['items'][number]) => {
    const option: UserItem = {
      id: user.id,
      name: user.name,
      email: user.email,
      avatar: user.avatar ?? undefined,
      student_code: user.user_code ?? undefined,
    };
    setSelectedUser(option);
    onChange?.(option);
    setOpen(false);
    setSearch('');
  };

  const handleClear = (e: React.MouseEvent | React.KeyboardEvent) => {
    e.stopPropagation();
    setSelectedUser(null);
    onChange?.(null);
  };

  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen);
    if (!newOpen) {
      setSearch('');
    }
  };

  const renderTriggerContent = () => {
    if (!displayValue) {
      return (
        <span className="text-muted-foreground">{placeholder ?? t('certificates:selectUser')}</span>
      );
    }
    return (
      <span className="flex items-center gap-2 min-w-0">
        <Avatar src={displayValue.avatar ?? undefined} size={20}>
          {displayValue.name?.charAt(0)?.toUpperCase() ?? '?'}
        </Avatar>
        <span className="truncate">{displayValue.name}</span>
      </span>
    );
  };

  return (
    <DropdownMenu open={open} onOpenChange={handleOpenChange}>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          disabled={disabled}
          className={cn(
            'flex h-10 w-full items-center justify-between rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
            className
          )}
        >
          <span className="flex-1 min-w-0 text-left">{renderTriggerContent()}</span>
          <span className="flex items-center gap-1 shrink-0">
            {displayValue && (
              <span
                role="button"
                tabIndex={0}
                onClick={handleClear}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleClear(e);
                  }
                }}
                className="p-1 hover:bg-accent rounded cursor-pointer"
                aria-label={t('certificates:clearSelection')}
              >
                <X className="h-4 w-4 text-muted-foreground" />
              </span>
            )}
            <ChevronsUpDown className="h-4 w-4 opacity-50" />
          </span>
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-(--radix-dropdown-menu-trigger-width) p-0" align="start">
        <div className="flex items-center border-b px-3" onKeyDown={(e) => e.stopPropagation()}>
          <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t('certificates:searchUsers')}
            className="h-10 border-0 focus-visible:ring-0 focus-visible:ring-offset-0 px-0"
            autoFocus
          />
        </div>

        <div className="max-h-[300px] overflow-y-auto p-1">
          {isLoading ? (
            <div className="space-y-1">
              {new Array(5).fill(0).map((_, i) => (
                <div key={i} className="flex items-center gap-2 p-2">
                  <Skeleton className="h-8 w-8 rounded-full" />
                  <Skeleton className="h-4 flex-1" />
                </div>
              ))}
            </div>
          ) : users.length === 0 ? (
            <div className="py-6 text-center text-sm text-muted-foreground">
              {search ? t('certificates:noUsersFound') : t('certificates:noUsersAvailable')}
            </div>
          ) : (
            users.map((user: ListUsersResponse['items'][number]) => {
              const isSelected = String(displayValue?.id) === String(user.id);
              return (
                <DropdownMenuItem
                  key={user.id}
                  onSelect={(event) => {
                    event.preventDefault();
                    handleSelect(user);
                  }}
                  className={cn('cursor-pointer', isSelected && 'bg-accent')}
                >
                  <Avatar src={user.avatar ?? undefined} size={28}>
                    {user.name?.charAt(0)?.toUpperCase() ?? '?'}
                  </Avatar>
                  <span className="flex-1 truncate">{user.name}</span>
                  {isSelected && <Check className="h-4 w-4 text-primary shrink-0" />}
                </DropdownMenuItem>
              );
            })
          )}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
