'use client';

import { useMutation, useQueryClient, type UseMutationOptions } from '@tanstack/react-query';
import { loginApi, profileApi } from '@/features/auth/login/services';
import { useAuthStore } from '@/stores/auth.store';
import type { LoginRequest, LoginResponse } from '@/features/auth/login/types';
import { jwtDecode } from 'jwt-decode';
import { UserRoleType } from '@/types';
import { message, notification } from 'antd';
import { extractErrorMessage } from '@/lib/errors';
export const AUTH_QUERY_KEYS = {
  all: ['auth'] as const,
  profile: (id: string | number) => [...AUTH_QUERY_KEYS.all, 'profile', id] as const,
};

interface AccessTokenPayload {
  exp?: number;
  iat?: number;
  role: UserRoleType;
  userId: number;
}



export function useLogin(
  options?: Omit<
    UseMutationOptions<LoginResponse, Error, LoginRequest>,
    'mutationFn'
  >
) {
  const queryClient = useQueryClient();

  return useMutation<LoginResponse, Error, LoginRequest>({
    mutationFn: async (credentials) => {
      const response = await loginApi.login(credentials);

      const accessToken = response.data.accessToken;

      console.log('accessToken', accessToken);

      // Lưu token
      useAuthStore.getState().setToken(accessToken);

      // Decode token để lấy user id
      const payload = jwtDecode<AccessTokenPayload>(accessToken);

      const profile = await profileApi.getProfile(payload?.userId?.toString() ?? '');
      useAuthStore.getState().setUser(profile);

      return response;
    },

    onSuccess: (data, variables, onMutateResult, context) => {
      message.success('Login successfully');
      const accessToken = data.data.accessToken;
      const payload = jwtDecode<AccessTokenPayload>(accessToken);
      queryClient.invalidateQueries({
        queryKey: AUTH_QUERY_KEYS.profile(payload.userId),
      });

      options?.onSuccess?.(
        data,
        variables,
        onMutateResult,
        context,
      );
      
    },
    onError: (error) => {
      const text = extractErrorMessage(error);
      notification.error({
        title: text,
        placement: 'topRight',
      });
    },

    ...options,
  });
}