import { apiClient } from '@/lib/api-client';
import type {
  CreateOrganizationPayload,
  ListOrganizationsResponse,
  Organization,
  OrganizationResponse,
  QueryParamsOrganization,
  UpdateOrganizationPayload,
} from '@/types';

const ENDPOINTS = {
  LIST: '/organizations',
  DETAIL: (id: string) => `/organizations/${id}`,
  CREATE: '/organizations',
  UPDATE: (id: string) => `/organizations/${id}`,
  DELETE: (id: string) => `/organizations/${id}`,
} as const;

function unwrapOrganization(response: Organization | OrganizationResponse): Organization {
  return 'data' in response ? response.data : response;
}

export const organizationService = {
  async getOrganizations(params?: QueryParamsOrganization): Promise<ListOrganizationsResponse> {
    return apiClient.get<ListOrganizationsResponse>(
      ENDPOINTS.LIST,
      params as Record<string, unknown>
    );
  },

  async getOrganizationById(id: string): Promise<Organization> {
    const response = await apiClient.get<Organization | OrganizationResponse>(ENDPOINTS.DETAIL(id));
    return unwrapOrganization(response);
  },

  async createOrganization(payload: CreateOrganizationPayload): Promise<Organization> {
    const response = await apiClient.post<Organization | OrganizationResponse>(
      ENDPOINTS.CREATE,
      payload
    );
    return unwrapOrganization(response);
  },

  async updateOrganization(id: string, payload: UpdateOrganizationPayload): Promise<Organization> {
    const response = await apiClient.patch<Organization | OrganizationResponse>(
      ENDPOINTS.UPDATE(id),
      payload
    );
    return unwrapOrganization(response);
  },

  async deleteOrganization(id: string): Promise<void> {
    await apiClient.delete(ENDPOINTS.DELETE(id));
  },
};
