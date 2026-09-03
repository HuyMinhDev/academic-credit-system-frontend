import { apiClient } from '@/lib/api-client';
import { API_ENDPOINTS } from '@/constants';
import type { UserDetail, UserDetailResponse } from '@/types';

export const profileApi = {
  getProfile: async (id: string): Promise<UserDetail> => {
    const response = await apiClient.get<UserDetailResponse>(
      API_ENDPOINTS.USER_BY_ID.replace(':id', id)
    );
    return response.data;
  },
};
