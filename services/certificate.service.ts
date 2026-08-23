import { CreateCertificateRequest, IssueCertificateResponse } from './../types/certificateHistory';
import { apiClient } from '@/lib/api-client';
import type { QueryParamsUser } from '@/types/api';
import { CertificateHistoryResponse } from '@/types/certificateHistory';

const ENDPOINTS = {
  LIST_CERTIFICATES_HISTORY: '/blockchain/certificates/history',
  CREATE_CERTIFICATE: '/blockchain/certificates',
} as const;

export const certificateService = {
  async getCertificateHistory(params?: QueryParamsUser): Promise<CertificateHistoryResponse> {
    return apiClient.get<CertificateHistoryResponse>(
      ENDPOINTS.LIST_CERTIFICATES_HISTORY,
      params as Record<string, unknown>
    );
  },

  //   async getUserById(id: string): Promise<User> {
  //     return apiClient.get<User>(ENDPOINTS.DETAIL(id));
  //   },

  async createCertificate(payload: CreateCertificateRequest): Promise<IssueCertificateResponse> {
    return apiClient.post<IssueCertificateResponse>(ENDPOINTS.CREATE_CERTIFICATE, payload);
  },

  //   async updateUser(id: string, payload: UpdateUserPayload): Promise<User> {
  //     return apiClient.patch<User>(ENDPOINTS.UPDATE(id), payload);
  //   },

  //   async deleteUser(id: string): Promise<void> {
  //     await apiClient.delete(ENDPOINTS.DELETE(id));
  //   },
};
