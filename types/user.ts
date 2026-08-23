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
  email: string;
  name: string;
  password: string;
  role?: 'student' | 'school_admin' | 'super_admin';
}

export interface UpdateUserPayload {
  name?: string;
  avatar?: string;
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
