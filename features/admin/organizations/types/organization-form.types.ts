import type { Organization } from '@/types';

export interface OrganizationFormData {
  code: string;
  name: string;
  address: string;
  tax_code: string;
  representative_name: string;
  representative_email: string;
  representative_phone: string;
  is_active: boolean;
  school_admin: {
    name: string;
    email: string;
    password: string;
    phone: string;
    wallet_address: string;
  };
}

export const emptyOrganizationForm: OrganizationFormData = {
  code: '',
  name: '',
  address: '',
  tax_code: '',
  representative_name: '',
  representative_email: '',
  representative_phone: '',
  is_active: true,
  school_admin: {
    name: '',
    email: '',
    password: '',
    phone: '',
    wallet_address: '',
  },
};

export function organizationToForm(organization: Organization): OrganizationFormData {
  return {
    code: organization.code ?? '',
    name: organization.name ?? '',
    address: organization.address ?? '',
    tax_code: organization.tax_code ?? '',
    representative_name: organization.representative_name ?? '',
    representative_email: organization.representative_email ?? '',
    representative_phone: organization.representative_phone ?? '',
    is_active: organization.is_active,
    school_admin: { ...emptyOrganizationForm.school_admin },
  };
}
