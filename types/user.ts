export type UserRole = 'ADMIN' | 'USER' | 'GUEST';
export type Gender = 'male' | 'female' | 'other';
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
  id: number;
  name: string;
  email: string;
  phone: string;
  role: UserRoleType;
  gender: Gender | null;
  birth_day: string | null;
  avatar: string | null;
  organization_id: number;
  wallet_address: string;
  created_at: string;
  updated_at: string;
}

export interface CreateUserPayload {
  name: string;
  email: string;
  password: string;
  phone?: string;
  birth_day?: string;
  gender?: Gender;
  role?: 'student' | 'school_admin' | 'super_admin';
  organization_id?: number;
  wallet_address?: string;
  user_code?: string;
}

export interface UpdateUserPayload {
  name?: string;
  avatar?: string;
  phone?: string;
  birth_day?: string;
  gender?: Gender;
  role?: 'student' | 'school_admin' | 'super_admin';
  wallet_address?: string;
  user_code?: string;
}

// New types for user
export type UserRoleType = 'student' | 'school_admin' | 'super_admin';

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

export interface ListUsersResponse {
  page: number;
  pageSize: number;
  totalItem: number;
  totalPage: number;
  items: UserItem[];
}

export interface UserItem {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: UserRoleType;
  gender: Gender | null;
  birth_day: string | null;
  avatar: string | null;
  organization_id: number;
  wallet_address: string;
  user_code?: string;
  created_at: string;
  updated_at: string;
}
