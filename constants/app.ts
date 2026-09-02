export const APP_NAME = 'Abc edu Apps';
export const APP_VERSION = '1.0.0';

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || 'https://abc-spring-production.up.railway.app/api/v1';
export const API_TIMEOUT = 30000;

export const API_ENDPOINTS = {
  LOGIN: '/auth/login',
  USER: '/users',
  USER_BY_ID: '/users/:id',
} as const;

export const ROUTES = {
  HOME: '/',
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  PROFILE: '/profile',
  SETTINGS: '/settings',
  DASHBOARD: '/admin/dashboard',
  CAMPAIGNS: '/admin/campaigns',
  USERS: '/admin/users',
} as const;

export const DEFAULT_PAGINATION = {
  PAGE: 1,
  PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 100,
} as const;

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
} as const;
