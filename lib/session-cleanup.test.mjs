import assert from 'node:assert/strict';
import test from 'node:test';
import { QueryClient } from '@tanstack/react-query';
import { AUTH_STORAGE_KEY, clearSessionData } from './session-cleanup-core.ts';

test('clearSessionData resets auth storage and clears the complete query client cache', () => {
  const queryClient = new QueryClient();
  queryClient.setQueryData(['current-account'], { id: 1, name: 'Old Account' });
  queryClient.getMutationCache().build(queryClient, {
    mutationFn: async () => 'mutated',
  });

  const removedKeys = [];
  let authWasReset = false;

  clearSessionData({
    resetAuthState: () => {
      authWasReset = true;
    },
    storage: {
      removeItem: (key) => {
        removedKeys.push(key);
      },
    },
    clearQueryCache: () => queryClient.clear(),
  });

  assert.equal(authWasReset, true);
  assert.deepEqual(removedKeys, [AUTH_STORAGE_KEY]);
  assert.equal(queryClient.getQueryCache().getAll().length, 0);
  assert.equal(queryClient.getMutationCache().getAll().length, 0);
});

