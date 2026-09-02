import { CertificateHistoryEventType } from './certificate';

export interface ApiResponse<T = unknown> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

export interface ApiError {
  message: string;
  code?: string;
  statusCode?: number;
}

export interface QueryParams {
  page?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  search?: string;
}

export interface QueryParamsUser {
  page?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  keyword?: string;
}

export interface QueryParamsOrganization {
  page?: number;
  pageSize?: number;
  keyword?: string;
}

export interface QueryParamsCertificateHistory {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  certificate_code?: string;
  keyword?: string;
  type?: CertificateHistoryEventType;
}

export interface QueryParamsCertificateLookup {
  certificate_code?: string;
}

export interface VerifyCertificateRequest {
  certificate_code: string;
}

export interface VerifyCertificateOnChain {
  certificate_code_hash: string;
  document_hash: string;
  issuer: string;
  issued_at: string;
  expires_at: string;
  revoked_at: string;
  status: string;
  status_label: string;
}

export interface VerifyCertificateData {
  is_valid: boolean;
  status: string;
  reason: string;
  certificate_code: string;
  token_id: string;
  issued_at: string;
  expires_at: string;
  revoked_at: string | null;
  document_hash: string;
  issuer_wallet_address: string;
  holder_wallet_address: string;
  metadata_uri: string;
  document_uri: string;
  on_chain: VerifyCertificateOnChain;
  mismatches: string[];
  verified_at: string;
}

export interface VerifyCertificateResponse {
  status: string;
  statusCode: number;
  message: string;
  data: VerifyCertificateData;
}
