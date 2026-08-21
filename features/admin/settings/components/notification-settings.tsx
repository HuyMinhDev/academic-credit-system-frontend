'use client';

import { Bell, Mail, Smartphone, User } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { SettingCard } from './setting-card';
import { SettingRow } from './setting-row';

const EMAIL_NOTIFICATIONS = [
  {
    icon: Mail,
    title: 'Marketing Emails',
    description: 'Receive updates about new features',
    defaultChecked: true,
  },
  {
    icon: Bell,
    title: 'Activity Alerts',
    description: 'Get notified about important changes',
    defaultChecked: true,
  },
  {
    icon: User,
    title: 'User Updates',
    description: 'Weekly digest of user activity',
    defaultChecked: false,
  },
];

const PUSH_NOTIFICATIONS = [
  {
    icon: Smartphone,
    title: 'Mobile App',
    description: 'Enable push notifications on mobile',
    defaultChecked: true,
  },
];

export function NotificationSettings() {
  return (
    <>
      <SettingCard
        title="Email Notifications"
        description="Choose what updates you want to receive via email."
      >
        {EMAIL_NOTIFICATIONS.map((item, index) => (
          <SettingRow
            key={item.title}
            icon={item.icon}
            title={item.title}
            description={item.description}
            showSeparator={index < EMAIL_NOTIFICATIONS.length - 1}
            control={<Switch defaultChecked={item.defaultChecked} />}
          />
        ))}
      </SettingCard>

      <SettingCard
        title="Push Notifications"
        description="Manage push notification preferences."
      >
        {PUSH_NOTIFICATIONS.map((item) => (
          <SettingRow
            key={item.title}
            icon={item.icon}
            title={item.title}
            description={item.description}
            control={<Switch defaultChecked={item.defaultChecked} />}
          />
        ))}
      </SettingCard>
    </>
  );
}
