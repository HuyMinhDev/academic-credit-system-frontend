export interface Organization {
  id: number;
  code: string;
  name: string;
  address: string;
  tax_code: string;
  representative_name: string;
  representative_email: string;
  representative_phone: string;
  is_active: boolean;
  created_by: number;
  created_at: string;
  updated_at: string;
}

export interface SchoolAdminPayload {
  name: string;
  email: string;
  password: string;
  phone: string;
  wallet_address: string;
}

export interface CreateOrganizationPayload {
  code: string;
  name: string;
  address: string;
  tax_code: string;
  representative_name: string;
  representative_email: string;
  representative_phone: string;
  is_active: boolean;
  school_admin: SchoolAdminPayload;
}

export interface UpdateOrganizationPayload {
  code: string;
  name: string;
  address: string;
  tax_code: string;
  representative_name: string;
  representative_email: string;
  representative_phone: string;
  is_active: boolean;
}

export interface ListOrganizationsResponse {
  page: number;
  pageSize: number;
  totalItem: number;
  totalPage: number;
  items: Organization[];
}

export interface OrganizationResponse {
  status: string;
  statusCode: number;
  message: string;
  data: Organization;
}
