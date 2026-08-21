'use client';

import { Key } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import { SettingCard } from './setting-card';
import { SettingRow } from './setting-row';

export function SecuritySettings() {
  const handleUpdatePassword = () => {
    toast.success('Password updated');
  };

  return (
    <>
      <SettingCard
        title="Change Password"
        description="Update your password to keep your account secure."
      >
        <div className="space-y-2">
          <Label htmlFor="currentPassword">Current Password</Label>
          <Input id="currentPassword" type="password" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="newPassword">New Password</Label>
          <Input id="newPassword" type="password" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="confirmPassword">Confirm New Password</Label>
          <Input id="confirmPassword" type="password" />
        </div>
        <div className="flex justify-end">
          <Button className="gap-2" onClick={handleUpdatePassword}>
            <Key className="h-4 w-4" />
            Update Password
          </Button>
        </div>
      </SettingCard>

      <SettingCard
        title="Two-Factor Authentication"
        description="Add an extra layer of security to your account."
      >
        <SettingRow
          icon={Key}
          title="Enable 2FA"
          description="Require authentication code when signing in"
          control={<Switch />}
        />
      </SettingCard>
    </>
  );
}
