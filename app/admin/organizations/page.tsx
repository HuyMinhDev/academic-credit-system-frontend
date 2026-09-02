'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { OrganizationList } from '@/features/admin/organizations';
import { useI18n } from '@/hooks/useI18n';

export default function OrganizationsPage() {
  const { t } = useI18n();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t('organizations:pageTitle')}</h1>
        <p className="text-muted-foreground">{t('organizations:pageSubtitle')}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t('organizations:organizationsList')}</CardTitle>
          <CardDescription>{t('organizations:organizationsListDescription')}</CardDescription>
        </CardHeader>
        <CardContent>
          <OrganizationList />
        </CardContent>
      </Card>
    </div>
  );
}
