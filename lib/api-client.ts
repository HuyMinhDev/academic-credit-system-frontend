import axios, { type AxiosInstance, type AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { API_BASE_URL, API_TIMEOUT, API_ENDPOINTS, HTTP_STATUS, ROUTES } from '@/constants';
import { getAuthToken } from '@/stores/auth.store';
import { clearClientSession } from '@/lib/session-cleanup';
import type { ApiError } from '@/types';

const PUBLIC_ENDPOINTS = [API_ENDPOINTS.LOGIN, '/auth/register'];

const isPublicEndpoint = (url?: string): boolean => {
  if (!url) return false;
  const path = url.split('?')[0];
  return PUBLIC_ENDPOINTS.some((endpoint) => path.endsWith(endpoint));
};

class ApiClient {
  private instance: AxiosInstance;

  constructor() {
    this.instance = axios.create({
      baseURL: API_BASE_URL,
      timeout: API_TIMEOUT,
      withCredentials: true,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.setupInterceptors();
  }

  private setupInterceptors(): void {
    this.instance.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        const token = getAuthToken();

        if (token && config.headers && !isPublicEndpoint(config.url)) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    this.instance.interceptors.response.use(
      (response) => response,
      (error: AxiosError<ApiError>) => {
        const status = error.response?.status;

        if (status === HTTP_STATUS.UNAUTHORIZED || status === HTTP_STATUS.FORBIDDEN) {
          this.handleAuthFailure();
        }
        return Promise.reject(error);
      }
    );
  }

  private handleAuthFailure(): void {
    clearClientSession();

    if (typeof window !== 'undefined' && !window.location.pathname.startsWith(ROUTES.LOGIN)) {
      window.location.replace(ROUTES.LOGIN);
    }
  }

  async get<T>(url: string, params?: Record<string, unknown>): Promise<T> {
    const response = await this.instance.get<T>(url, { params });
    return response.data;
  }

  async post<T>(url: string, data?: unknown): Promise<T> {
    const response = await this.instance.post<T>(url, data);
    return response.data;
  }

  async put<T>(url: string, data?: unknown): Promise<T> {
    const response = await this.instance.put<T>(url, data);
    return response.data;
  }

  async patch<T>(url: string, data?: unknown): Promise<T> {
    const response = await this.instance.patch<T>(url, data);
    return response.data;
  }

  async delete<T>(url: string): Promise<T> {
    const response = await this.instance.delete<T>(url);
    return response.data;
  }
}

export const apiClient = new ApiClient();
