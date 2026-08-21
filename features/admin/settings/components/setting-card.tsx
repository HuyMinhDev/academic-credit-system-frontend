import * as React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

interface SettingCardProps {
  title: React.ReactNode;
  description: React.ReactNode;
  children: React.ReactNode;
}

export function SettingCard({ title, description, children }: SettingCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle suppressHydrationWarning>{title}</CardTitle>
        <CardDescription suppressHydrationWarning>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">{children}</CardContent>
    </Card>
  );
}