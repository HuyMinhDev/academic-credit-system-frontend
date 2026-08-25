import { CreateCertificateRequest, IssueCertificateResponse } from './../types/certificateHistory';
import { apiClient } from '@/lib/api-client';
import type {
  QueryParamsCertificateHistory,
  QueryParamsCertificateLookup,
  QueryParamsUser,
  VerifyCertificateRequest,
  VerifyCertificateResponse,
} from '@/types/api';
import {
  CertificateDetailResponse,
  RevokeCertificateRequest,
  RevokeCertificateResponse,
} from '@/types/certificate';
import { CertificateHistoryResponse } from '@/types/certificateHistory';

const ENDPOINTS = {
  LIST_CERTIFICATES_HISTORY: '/blockchain/certificates/history',
  CREATE_CERTIFICATE: '/blockchain/certificates',
  LOOKUP_CERTIFICATE: '/blockchain/certificates/lookup',
  REVOKE_CERTIFICATE: '/blockchain/certificates/revoke',
  VERIFY_CERTIFICATE: '/blockchain/certificates/verify',
} as const;

export const certificateService = {
  async getCertificateHistory(
    params?: QueryParamsCertificateHistory
  ): Promise<CertificateHistoryResponse> {
    return apiClient.get<CertificateHistoryResponse>(
      ENDPOINTS.LIST_CERTIFICATES_HISTORY,
      params as Record<string, unknown>
    );
  },

  async lookupCertificate(
    params?: QueryParamsCertificateLookup
  ): Promise<CertificateDetailResponse> {
    return apiClient.get<CertificateDetailResponse>(
      ENDPOINTS.LOOKUP_CERTIFICATE,
      params as Record<string, unknown>
    );
  },

  async createCertificate(
    payload: QueryParamsCertificateLookup
  ): Promise<IssueCertificateResponse> {
    return apiClient.post<IssueCertificateResponse>(ENDPOINTS.CREATE_CERTIFICATE, payload);
  },

  async revokeCertificate(payload: RevokeCertificateRequest): Promise<RevokeCertificateResponse> {
    return apiClient.post<RevokeCertificateResponse>(ENDPOINTS.REVOKE_CERTIFICATE, payload);
  },

  async verifyCertificate(payload: VerifyCertificateRequest): Promise<VerifyCertificateResponse> {
    return apiClient.post<VerifyCertificateResponse>(ENDPOINTS.VERIFY_CERTIFICATE, payload);
  },
};
