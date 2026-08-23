'use client';

import { useQuery, type UseQueryOptions } from '@tanstack/react-query';
import type { QueryParams, QueryParamsCertificateHistory } from '@/types/api';
import { CertificateHistoryResponse } from '@/types/certificateHistory';
import { certificateService } from '@/services/certificate.service';
export const USER_QUERY_CERTIFICATION_HISTORY = {
  all: ['users'] as const,
  lists: () => [...USER_QUERY_CERTIFICATION_HISTORY.all, 'list'] as const,
  list: (params?: QueryParams) => [...USER_QUERY_CERTIFICATION_HISTORY.lists(), params] as const,
  details: () => [...USER_QUERY_CERTIFICATION_HISTORY.all, 'detail'] as const,
  detail: (id: string | number) =>
    [...USER_QUERY_CERTIFICATION_HISTORY.details(), String(id)] as const,
};

export function useCertificateHistory(
  params?: QueryParamsCertificateHistory,
  options?: Omit<UseQueryOptions<CertificateHistoryResponse, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: USER_QUERY_CERTIFICATION_HISTORY.list(params),
    queryFn: () => certificateService.getCertificateHistory(params),
    ...options,
  });
}
