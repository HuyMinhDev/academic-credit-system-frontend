export const AUTH_STORAGE_KEY = 'auth-storage';

interface SessionCleanupDependencies {
  resetAuthState: () => void;
  storage?: Pick<Storage, 'removeItem'>;
  clearQueryCache: () => void;
}

export function clearSessionData({
  resetAuthState,
  storage,
  clearQueryCache,
}: SessionCleanupDependencies): void {
  resetAuthState();
  storage?.removeItem(AUTH_STORAGE_KEY);
  clearQueryCache();
}

