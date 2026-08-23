export interface CertificateHistoryResponse {
  status: string;
  statusCode: number;
  message: string;
  data: CertificateHistoryData;
}

export interface CertificateHistoryData {
  scope: string;
  organization_id: number;
  organization_ids: number[];
  holder_user_id: number | null;

  total_certificates: number;
  total_issued: number;
  total_revoked: number;

  events: CertificateHistoryEvent[];

  pagination: Pagination;
}

export interface CertificateHistoryEvent {
  event_id: number;
  certificate_id: number;
  certificate_code: string;
  event_type: CertificateEventType;

  tx_hash: string;
  block_number: string;
  block_timestamp: string;
  log_index: number;
  chain_id: number;

  actor_wallet_address: string;
  actor_user_id: number | null;

  reason_hash: string | null;
  reason: string | null;

  payload: CertificateEventPayload;

  indexed_at: string;
  issue_date: string;
  expires_at: string | null;
  revoked_at: string | null;
}

export interface CertificateEventPayload {
  args: CertificateEventArgs;
  document_uri: string;
  metadata_uri: string;
}

export interface CertificateEventArgs {
  holder: string;
  expiresAt: number;
  documentHash: string;
  certificateCodeHash: string;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  total_pages: number;
}

export type CertificateEventType = 'Issued' | 'Revoked' | 'Renewed';

export interface CreateCertificateRequest {
  holder_user_id: number;
  certificate_code: string;
  expires_at: string;
  certificate_metadata: {
    holder_full_name: string;
    student_code: string;
    program_name: string;
    major: string;
    degree_type: string;
    classification: string;
    gpa: number;
    graduation_year: number;
    issue_decision_number: string;
    issue_date: string;
  };
}

export interface IssueCertificateResponse {
  status: string;
  statusCode: number;
  message: string;
  data: CertificateCreateData;
}

export interface CertificateCreateData {
  certificate_id: number;
  token_id: string;
  tx_hash: string;
  block_number: number;
  block_timestamp: string;
  certificate_code: string;
  holder_user_id: number;
  holder_wallet_address: string;
  organization_id: number;
  issuer_user_id: number;
  issuer_wallet_address: string;
  contract_address: string;
  chain_id: number;
  document_hash: string;
  document_ipfs_cid: string;
  document_uri: string;
  metadata_ipfs_cid: string;
  metadata_uri: string;
  status: string;
  issued_at: string;
  expires_at: string;
}
