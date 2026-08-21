export type UserRole = 'ADMIN' | 'USER' | 'GUEST';
export type Gender = 'MALE' | 'FEMALE' | 'OTHER';
export type Language = 'EN' | 'VI';

export interface UserProfileDetail {
  id: string;
  username: string;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  gender: Gender;
  phone: string;
  avatarUrl: string;
  dob: string;
  address: string;
  role: UserRole;
  language: Language;
  isActive: boolean;
}

export interface UserProfileResponse {
  profile: UserProfileDetail;
  courseProgress: unknown;
}

export type UserProfile = UserProfileDetail;

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: 'admin' | 'user' | 'guest';
  createdAt: string;
  updatedAt: string;
}

export interface CreateUserPayload {
  email: string;
  name: string;
  password: string;
  role?: 'admin' | 'user' | 'guest';
}

export interface UpdateUserPayload {
  name?: string;
  avatar?: string;
}

// New types for user
export type UserRoleType =
  | "student"
  | "school_admin"
  | "issuer"
  | "employer"
  | "admin";

export interface UserDetail {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: UserRoleType;
  gender: string | null;
  birth_day: string | null;
  avatar: string | null;
  organization_id: number;
  wallet_address: string;
  created_at: string; 
  updated_at: string; 
}

export interface UserDetailResponse {
  data: UserDetail;
  message: string;
  status: string;
  statusCode: number;
}