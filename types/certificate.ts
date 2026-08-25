export interface CertificateDetailResponse {
  status: string;
  statusCode: number;
  message: string;
  data: CertificateDetail;
}

export interface CertificateDetail {
  certificate_id: number;
  token_id: string;
  certificate_code: string;
  certificate_code_hash: string;
  document_hash: string;

  holder_user_id: number;
  holder_wallet_address: string;

  organization_id: number;

  issuer_user_id: number;
  issuer_wallet_address: string;

  issued_at: string;
  expires_at: string;

  status: 'ACTIVE' | 'REVOKED' | 'EXPIRED';

  revoked_at: string | null;
  revocation_reason_hash: string | null;
  revocation_reason: string | null;

  metadata_uri: string;
  document_uri: string;

  on_chain_issued_at: string;
  on_chain_expires_at: string;
  on_chain_revoked_at: string;
  on_chain_status: number;

  tx_hash: string;

  metadata: CertificateMetadata;
}

export interface CertificateMetadata {
  holder_full_name: string;
  student_code: string;
  program_name: string;
  major: string;
  degree_type: string;
  classification: string;
  gpa: string;
  graduation_year: number;
  issue_decision_number: string;
  issue_date: string; // ISO 8601
}

export interface RevokeCertificateRequest {
  token_id: string;
  reason: string;
}

export interface RevokeCertificateResponse {
  status: string;
  statusCode: number;
  message: string;
  data: {
    certificate_id: number;
    token_id: string;
    revoked_at: string;
    revocation_reason: string;
    tx_hash: string;
  };
}

export enum CertificateHistoryEventType {
  ISSUED = 'Issued',
  REVOKED = 'Revoked',
  EXPIRED = 'Expired',
}