'use client';

import * as React from 'react';
import type { Matcher } from 'react-day-picker';
import { Calendar as CalendarIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Calendar } from '@/components/ui/calendar';

export type DatePickerProps = Readonly<{
  value: Date | undefined;
  onChange: (date: Date | undefined) => void;
  placeholder?: string;
  disabled?: boolean;
  id?: string;
  disablePast?: boolean;
  disableFuture?: boolean;
}>;

const formatDate = (date: Date | undefined): string => {
  if (!date) return '';
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
};

export function DatePicker({
  value,
  onChange,
  placeholder,
  disabled,
  id,
  disablePast = true,
  disableFuture = false,
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false);

  const today = React.useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const tomorrow = React.useMemo(() => {
    const d = new Date(today);
    d.setDate(d.getDate() + 1);
    return d;
  }, [today]);

  const disabledMatcher = React.useMemo<Matcher | undefined>(() => {
    if (!disablePast && !disableFuture) return undefined;
    if (disablePast && disableFuture) {
      return [{ before: today }, { after: today }] as unknown as Matcher;
    }
    if (disablePast) return { before: today };
    return { after: tomorrow };
  }, [disablePast, disableFuture, today, tomorrow]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          id={id}
          type="button"
          variant="outline"
          disabled={disabled}
          className="w-full justify-start text-left font-normal"
        >
          <CalendarIcon className="mr-2 h-4 w-4" />
          {value ? formatDate(value) : <span className="text-muted-foreground">{placeholder}</span>}
        </Button>
      </DialogTrigger>
      <DialogContent className="w-auto max-w-fit p-4">
        <DialogHeader>
          <DialogTitle>{placeholder}</DialogTitle>
        </DialogHeader>
        <Calendar
          mode="single"
          selected={value}
          onSelect={(date) => {
            onChange(date);
            setOpen(false);
          }}
          disabled={disabledMatcher}
          defaultMonth={value ?? today}
          className="rounded-lg border"
        />
      </DialogContent>
    </Dialog>
  );
}
