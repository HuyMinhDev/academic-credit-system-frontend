import { clearBrowserQueryCache } from '@/lib/query-client';
import { clearSessionData } from '@/lib/session-cleanup-core';
import { useAuthStore } from '@/stores/auth.store';

export function clearClientSession(): void {
  clearSessionData({
    resetAuthState: () => useAuthStore.getState().logout(),
    storage: typeof window === 'undefined' ? undefined : window.localStorage,
    clearQueryCache: clearBrowserQueryCache,
  });
}

