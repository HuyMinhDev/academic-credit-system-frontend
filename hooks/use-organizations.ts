'use client';

import {
  useMutation,
  useQuery,
  useQueryClient,
  type UseMutationOptions,
  type UseQueryOptions,
} from '@tanstack/react-query';
import { organizationService } from '@/services';
import type {
  CreateOrganizationPayload,
  ListOrganizationsResponse,
  Organization,
  QueryParamsOrganization,
  UpdateOrganizationPayload,
} from '@/types';

export const ORGANIZATION_QUERY_KEYS = {
  all: ['organizations'] as const,
  lists: () => [...ORGANIZATION_QUERY_KEYS.all, 'list'] as const,
  list: (params?: QueryParamsOrganization) => [...ORGANIZATION_QUERY_KEYS.lists(), params] as const,
  details: () => [...ORGANIZATION_QUERY_KEYS.all, 'detail'] as const,
  detail: (id: string | number) => [...ORGANIZATION_QUERY_KEYS.details(), String(id)] as const,
};

export function useOrganizations(
  params?: QueryParamsOrganization,
  options?: Omit<UseQueryOptions<ListOrganizationsResponse, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    ...options,
    queryKey: ORGANIZATION_QUERY_KEYS.list(params),
    queryFn: () => organizationService.getOrganizations(params),
  });
}

export function useOrganization(
  id: string,
  options?: Omit<UseQueryOptions<Organization, Error>, 'queryKey' | 'queryFn'>
) {
  const { enabled = true, ...queryOptions } = options ?? {};

  return useQuery({
    ...queryOptions,
    queryKey: ORGANIZATION_QUERY_KEYS.detail(id),
    queryFn: () => organizationService.getOrganizationById(id),
    enabled: Boolean(id) && enabled,
  });
}

export function useCreateOrganization(
  options?: Omit<UseMutationOptions<Organization, Error, CreateOrganizationPayload>, 'mutationFn'>
) {
  const queryClient = useQueryClient();
  const { onSuccess, ...mutationOptions } = options ?? {};

  return useMutation({
    ...mutationOptions,
    mutationFn: (payload) => organizationService.createOrganization(payload),
    onSuccess: async (data, variables, onMutateResult, context) => {
      await queryClient.invalidateQueries({ queryKey: ORGANIZATION_QUERY_KEYS.lists() });
      await onSuccess?.(data, variables, onMutateResult, context);
    },
  });
}

export function useUpdateOrganization(
  options?: Omit<
    UseMutationOptions<Organization, Error, { id: string; payload: UpdateOrganizationPayload }>,
    'mutationFn'
  >
) {
  const queryClient = useQueryClient();
  const { onSuccess, ...mutationOptions } = options ?? {};

  return useMutation({
    ...mutationOptions,
    mutationFn: ({ id, payload }) => organizationService.updateOrganization(id, payload),
    onSuccess: async (data, variables, onMutateResult, context) => {
      await queryClient.invalidateQueries({ queryKey: ORGANIZATION_QUERY_KEYS.lists() });
      queryClient.setQueryData(ORGANIZATION_QUERY_KEYS.detail(data.id), data);
      await onSuccess?.(data, variables, onMutateResult, context);
    },
  });
}

export function useDeleteOrganization(
  options?: Omit<UseMutationOptions<void, Error, string>, 'mutationFn'>
) {
  const queryClient = useQueryClient();
  const { onSuccess, ...mutationOptions } = options ?? {};

  return useMutation({
    ...mutationOptions,
    mutationFn: (id) => organizationService.deleteOrganization(id),
    onSuccess: async (data, id, onMutateResult, context) => {
      await queryClient.invalidateQueries({ queryKey: ORGANIZATION_QUERY_KEYS.lists() });
      queryClient.removeQueries({ queryKey: ORGANIZATION_QUERY_KEYS.detail(id) });
      await onSuccess?.(data, id, onMutateResult, context);
    },
  });
}
