'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useI18n } from '@/hooks/useI18n';

export default function UsersPage() {
  const { t } = useI18n();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t('certificates:pageTitle')}</h1>
        <p className="text-muted-foreground">{t('certificates:pageSubtitle')}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t('certificates:certificatesList')}</CardTitle>
          <CardDescription>{t('certificates:certificatesListDescription')}</CardDescription>
        </CardHeader>
        <CardContent>
          {/* Certificate list will be added here */}
        </CardContent>
      </Card>
    </div>
  );
}
