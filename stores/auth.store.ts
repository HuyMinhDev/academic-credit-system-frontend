import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { AUTH_STORAGE_KEY } from '@/lib/session-cleanup-core';
import type { UserDetail } from '@/types';

const removePersistedAuthStorage = () => {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
  }
};

interface AuthState {
  token: string | null;
  user: UserDetail | null;
  isLoading: boolean;

  setToken: (token: string | null) => void;
  setUser: (user: UserDetail | null) => void;
  login: (token: string, user: UserDetail) => void;
  logout: () => void;
  setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      isLoading: false,

      setToken: (token) => set({ token }),
      setUser: (user) => set({ user }),

      login: (token, user) =>
        set({
          token,
          user,
          isLoading: false,
        }),

      logout: () => {
        set({
          token: null,
          user: null,
          isLoading: false,
        });
        removePersistedAuthStorage();
      },

      setLoading: (loading) => set({ isLoading: loading }),
    }),
    {
      name: AUTH_STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        token: state.token,
        user: state.user,
      }),
    }
  )
);

export const getAuthToken = (): string | null => useAuthStore.getState().token;
export const getAuthUser = (): UserDetail | null => useAuthStore.getState().user;
export const isAuthenticated = (): boolean => !!useAuthStore.getState().token;
