import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { UserDetail } from '@/types';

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

      logout: () =>
        set({
          token: null,
          user: null,
          isLoading: false,
        }),

      setLoading: (loading) => set({ isLoading: loading }),
    }),
    {
      name: 'auth-storage',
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
