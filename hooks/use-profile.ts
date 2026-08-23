'use client';

import { useQuery, type UseQueryOptions } from '@tanstack/react-query';
import { profileApi } from '@/features/auth/login/services';
import type { UserDetail } from '@/types';
import { AUTH_QUERY_KEYS } from './use-login';

export function useProfile(
  id: string | number,
  options?: Omit<UseQueryOptions<UserDetail, Error>, 'queryKey' | 'queryFn' | 'enabled'>
) {
  return useQuery({
    queryKey: AUTH_QUERY_KEYS.profile(id),
    queryFn: () => profileApi.getProfile(id.toString()),
    enabled: id !== undefined && id !== null && id !== '',
    ...options,
  });
}
