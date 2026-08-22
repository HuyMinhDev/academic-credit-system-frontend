'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { UserList } from '@/features/admin/users';
import { useI18n } from '@/hooks/useI18n';

export default function UsersPage() {
  const { t } = useI18n();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t('users:pageTitle')}</h1>
        <p className="text-muted-foreground">{t('users:pageSubtitle')}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t('users:usersList')}</CardTitle>
          <CardDescription>{t('users:usersListDescription')}</CardDescription>
        </CardHeader>
        <CardContent>
          <UserList />
        </CardContent>
      </Card>
    </div>
  );
}
