'use client';

import { Globe } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { SettingCard } from './setting-card';

const THEMES = ['Light', 'Dark', 'System'] as const;
const ACCENT_COLORS = [
  'bg-blue-500',
  'bg-green-500',
  'bg-purple-500',
  'bg-orange-500',
  'bg-red-500',
] as const;

const DEFAULT_THEME: (typeof THEMES)[number] = 'Light';
const DEFAULT_ACCENT: (typeof ACCENT_COLORS)[number] = 'bg-blue-500';

export function AppearanceSettings() {
  return (
    <SettingCard
      title="Theme Settings"
      description="Customize the look and feel of your dashboard."
    >
      <div className="space-y-2">
        <Label>Theme</Label>
        <div className="grid grid-cols-3 gap-4">
          {THEMES.map((theme) => {
            const isActive = theme === DEFAULT_THEME;
            return (
              <button
                key={theme}
                type="button"
                className={`p-4 rounded-lg border-2 transition-all ${
                  isActive
                    ? 'border-primary bg-muted/50'
                    : 'border-transparent hover:border-muted'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  <span className="text-sm font-medium">{theme}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <Separator />

      <div className="space-y-2">
        <Label>Accent Color</Label>
        <div className="flex gap-3">
          {ACCENT_COLORS.map((color) => {
            const isActive = color === DEFAULT_ACCENT;
            return (
              <button
                key={color}
                type="button"
                aria-label={`Accent color ${color.replace('bg-', '')}`}
                className={`h-10 w-10 rounded-full ${color} ring-2 ring-offset-2 ring-offset-background transition-all ${
                  isActive
                    ? 'ring-primary'
                    : 'ring-transparent hover:ring-muted'
                }`}
              />
            );
          })}
        </div>
      </div>
    </SettingCard>
  );
}
