import axios, { type AxiosError } from 'axios';
import type { ApiError } from '@/types';

interface ServerErrorPayload {
  message?: string;
  error?: string;
  statusCode?: number;
}

export function extractErrorMessage(
  error: unknown,
  fallback = 'Đã xảy ra lỗi. Vui lòng thử lại.'
): string {
  if (axios.isAxiosError<ServerErrorPayload>(error)) {
    const data = error.response?.data;
    if (data?.message) return data.message;
    if (data?.error) return data.error;
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  if (typeof error === 'object' && error !== null) {
    const errObj = error as Partial<ApiError>;
    if (errObj.message) return errObj.message;
  }

  if (typeof error === 'string') {
    return error;
  }

  return fallback;
}

export function isApiError(error: unknown): error is AxiosError<ServerErrorPayload> {
  return axios.isAxiosError<ServerErrorPayload>(error);
}
