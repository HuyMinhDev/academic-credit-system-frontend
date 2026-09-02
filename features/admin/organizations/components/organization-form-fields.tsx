'use client';

import * as React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useI18n } from '@/hooks/useI18n';
import type { OrganizationFormData } from '../types';

interface OrganizationFormFieldsProps {
  form: OrganizationFormData;
  setForm: React.Dispatch<React.SetStateAction<OrganizationFormData>>;
  mode: 'create' | 'update';
  idPrefix: string;
}

export function OrganizationFormFields({
  form,
  setForm,
  mode,
  idPrefix,
}: OrganizationFormFieldsProps) {
  const { t } = useI18n();

  const updateField = <K extends keyof OrganizationFormData>(
    field: K,
    value: OrganizationFormData[K]
  ) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const updateSchoolAdmin = (field: keyof OrganizationFormData['school_admin'], value: string) => {
    setForm((current) => ({
      ...current,
      school_admin: { ...current.school_admin, [field]: value },
    }));
  };

  return (
    <div className="space-y-6 py-2">
      <div className="grid gap-4 md:grid-cols-2">
        <FormField
          id={`${idPrefix}-code`}
          label={t('organizations:code')}
          required
          value={form.code}
          placeholder={t('organizations:codePlaceholder')}
          onChange={(value) => updateField('code', value)}
        />
        <FormField
          id={`${idPrefix}-name`}
          label={t('organizations:name')}
          required
          value={form.name}
          placeholder={t('organizations:namePlaceholder')}
          onChange={(value) => updateField('name', value)}
        />
        <FormField
          id={`${idPrefix}-address`}
          label={t('organizations:address')}
          value={form.address}
          placeholder={t('organizations:addressPlaceholder')}
          onChange={(value) => updateField('address', value)}
        />
        <FormField
          id={`${idPrefix}-tax-code`}
          label={t('organizations:taxCode')}
          value={form.tax_code}
          placeholder={t('organizations:taxCodePlaceholder')}
          onChange={(value) => updateField('tax_code', value)}
        />
        <FormField
          id={`${idPrefix}-representative-name`}
          label={t('organizations:representativeName')}
          required
          value={form.representative_name}
          placeholder={t('organizations:representativeNamePlaceholder')}
          onChange={(value) => updateField('representative_name', value)}
        />
        <FormField
          id={`${idPrefix}-representative-email`}
          label={t('organizations:representativeEmail')}
          required
          type="email"
          value={form.representative_email}
          placeholder={t('organizations:representativeEmailPlaceholder')}
          onChange={(value) => updateField('representative_email', value)}
        />
        <FormField
          id={`${idPrefix}-representative-phone`}
          label={t('organizations:representativePhone')}
          value={form.representative_phone}
          placeholder={t('organizations:representativePhonePlaceholder')}
          onChange={(value) => updateField('representative_phone', value)}
        />
        <div className="space-y-2">
          <Label htmlFor={`${idPrefix}-is-active`}>{t('organizations:isActive')}</Label>
          <div className="flex h-10 items-center gap-3 rounded-lg border border-input px-3">
            <Switch
              id={`${idPrefix}-is-active`}
              checked={form.is_active}
              onCheckedChange={(checked) => updateField('is_active', checked)}
            />
            <span className="text-sm text-muted-foreground">
              {form.is_active ? t('organizations:active') : t('organizations:inactive')}
            </span>
          </div>
        </div>
      </div>

      {mode === 'create' && (
        <div className="space-y-4 border-t pt-5">
          <div>
            <h3 className="font-semibold">{t('organizations:schoolAdminSection')}</h3>
            <p className="text-sm text-muted-foreground">
              {t('organizations:schoolAdminDescription')}
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <FormField
              id={`${idPrefix}-school-admin-name`}
              label={t('organizations:schoolAdminName')}
              required
              value={form.school_admin.name}
              placeholder={t('organizations:schoolAdminNamePlaceholder')}
              onChange={(value) => updateSchoolAdmin('name', value)}
            />
            <FormField
              id={`${idPrefix}-school-admin-email`}
              label={t('organizations:schoolAdminEmail')}
              required
              type="email"
              value={form.school_admin.email}
              placeholder={t('organizations:schoolAdminEmailPlaceholder')}
              onChange={(value) => updateSchoolAdmin('email', value)}
            />
            <FormField
              id={`${idPrefix}-school-admin-password`}
              label={t('organizations:schoolAdminPassword')}
              required
              type="password"
              value={form.school_admin.password}
              placeholder={t('organizations:schoolAdminPasswordPlaceholder')}
              onChange={(value) => updateSchoolAdmin('password', value)}
            />
            <FormField
              id={`${idPrefix}-school-admin-phone`}
              label={t('organizations:schoolAdminPhone')}
              value={form.school_admin.phone}
              placeholder={t('organizations:schoolAdminPhonePlaceholder')}
              onChange={(value) => updateSchoolAdmin('phone', value)}
            />
            <div className="md:col-span-2">
              <FormField
                id={`${idPrefix}-school-admin-wallet`}
                label={t('organizations:schoolAdminWalletAddress')}
                value={form.school_admin.wallet_address}
                placeholder={t('organizations:schoolAdminWalletAddressPlaceholder')}
                onChange={(value) => updateSchoolAdmin('wallet_address', value)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

interface FormFieldProps {
  id: string;
  label: string;
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
  type?: React.HTMLInputTypeAttribute;
  required?: boolean;
}

function FormField({
  id,
  label,
  value,
  placeholder,
  onChange,
  type = 'text',
  required = false,
}: FormFieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      <Input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
