'use client';

import { Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuthStore } from '@/stores';
import { toast } from 'sonner';
import { SettingCard } from './setting-card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui';
import { useTranslation } from 'react-i18next';
import '@/shared/i18n';

export function ProfileSettings() {
  const { t } = useTranslation('settings');
  const user = useAuthStore((state) => state.user);

  console.log('user11', user);

  const handleSave = () => {
    toast.success('Profile updated');
  };

  return (
    <SettingCard title={t('profile.title')} description={t('profile.description')}>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="lastName">Full Name</Label>
          <Input id="lastName" defaultValue={user?.name ?? ''} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input disabled id="email" type="email" defaultValue={user?.email ?? ''} />
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" defaultValue={user?.phone ?? ''} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="city">Date of Birth</Label>
          <Input
            id="dateOfBirth"
            defaultValue={user?.birth_day ? new Date(user?.birth_day).toLocaleDateString() : ''}
          />
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="address">Gender</Label>
          <Select defaultValue={user?.gender ?? ''}>
            <SelectTrigger>
              <SelectValue placeholder="Select Gender" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="MALE">Male</SelectItem>
              <SelectItem value="FEMALE">Female</SelectItem>
              <SelectItem value="OTHER">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="role">Role</Label>
          <Input disabled id="role" defaultValue={user?.role ?? ''} />
        </div>
      </div>

      <div className="flex justify-end">
        <Button className="gap-2" onClick={handleSave}>
          <Save className="h-4 w-4" />
          Save Changes
        </Button>
      </div>
    </SettingCard>
  );
}
