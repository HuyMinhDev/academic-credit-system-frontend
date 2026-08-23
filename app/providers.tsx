'use client';

import { QueryProvider } from '@/components/providers/query-provider';
// import { Toaster } from '@/components/ui/sonner';
import { useLanguageFromProfile } from '@/hooks/use-language-from-profile';

interface ProvidersProps {
  children: React.ReactNode;
}

function LanguageSync() {
  useLanguageFromProfile();
  return null;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <QueryProvider>
      <LanguageSync />
      {children}
      {/* <Toaster richColors  closeButton position="top-right" /> */}
    </QueryProvider>
  );
}
