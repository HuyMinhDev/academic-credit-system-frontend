import * as React from 'react';
import type { LucideIcon } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

interface SettingRowProps {
  icon: LucideIcon;
  title: string;
  description: string;
  control: React.ReactNode;
  showSeparator?: boolean;
}

export function SettingRow({
  icon: Icon,
  title,
  description,
  control,
  showSeparator = false,
}: SettingRowProps) {
  return (
    <>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
            <Icon className="h-5 w-5 text-muted-foreground" />
          </div>
          <div>
            <p className="font-medium">{title}</p>
            <p className="text-sm text-muted-foreground">{description}</p>
          </div>
        </div>
        {control}
      </div>
      {showSeparator && <Separator />}
    </>
  );
}
