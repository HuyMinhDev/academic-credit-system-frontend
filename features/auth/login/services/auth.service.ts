import { apiClient } from '@/lib/api-client';
import { API_ENDPOINTS } from '@/constants';
import type { LoginRequest, LoginResponse } from '../types';

export const loginApi = {
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    return apiClient.post<LoginResponse>(API_ENDPOINTS.LOGIN, credentials);
  },
};
