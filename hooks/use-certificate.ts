import { certificateService } from '@/services/certificate.service';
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
