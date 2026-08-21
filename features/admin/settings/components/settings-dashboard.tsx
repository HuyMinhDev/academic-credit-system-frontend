'use client';

import { Bell, Palette, Shield, User } from 'lucide-react';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { ProfileSettings } from './profile-settings';
import { NotificationSettings } from './notification-settings';
import { SecuritySettings } from './security-settings';
import { AppearanceSettings } from './appearance-settings';

const TABS = [
  { value: 'profile', label: 'Profile', icon: User, Content: ProfileSettings },
  { value: 'notifications', label: 'Notifications', icon: Bell, Content: NotificationSettings },
  { value: 'security', label: 'Security', icon: Shield, Content: SecuritySettings },
  { value: 'appearance', label: 'Appearance', icon: Palette, Content: AppearanceSettings },
] as const;

export function SettingsDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account settings and preferences.
        </p>
      </div>

      <Tabs defaultValue="profile" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          {TABS.map(({ value, label, icon: Icon }) => (
            <TabsTrigger key={value} value={value} className="gap-2">
              <Icon className="h-4 w-4" />
              {label}
            </TabsTrigger>
          ))}
        </TabsList>

        {TABS.map(({ value, Content }) => (
          <TabsContent key={value} value={value} className="space-y-4">
            <Content />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
