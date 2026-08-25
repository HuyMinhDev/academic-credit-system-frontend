import { certificateService } from '@/services/certificate.service';
import { QueryParamsCertificateLookup, VerifyCertificateRequest, VerifyCertificateResponse } from '@/types';
import {
  CertificateDetailResponse,
  RevokeCertificateRequest,
  RevokeCertificateResponse,
} from '@/types/certificate';
import { CreateCertificateRequest, IssueCertificateResponse } from '@/types/certificateHistory';
import { useMutation, type UseMutationOptions } from '@tanstack/react-query';

export function useCreateCertificate(
  options?: Omit<
    UseMutationOptions<IssueCertificateResponse, Error, CreateCertificateRequest>,
    'mutationFn'
  >
) {
  return useMutation({
    mutationFn: (payload) => certificateService.createCertificate(payload),
    ...options,
  });
}

export function useLookupCertificate(
  options?: Omit<
    UseMutationOptions<CertificateDetailResponse, Error, QueryParamsCertificateLookup>,
    'mutationFn'
  >
) {
  return useMutation({
    mutationFn: (payload) => certificateService.lookupCertificate(payload),
    ...options,
  });
}

export function useRevokeCertificate(
  options?: Omit<
    UseMutationOptions<RevokeCertificateResponse, Error, RevokeCertificateRequest>,
    'mutationFn'
  >
) {
  return useMutation({
    mutationFn: (payload) => certificateService.revokeCertificate(payload),
    ...options,
  });
}

export function useVerifyCertificate(
  options?: Omit<
    UseMutationOptions<VerifyCertificateResponse, Error, VerifyCertificateRequest>,
    'mutationFn'
  >
) {
  return useMutation({
    mutationFn: (payload) => certificateService.verifyCertificate(payload),
    ...options,
  });
}
