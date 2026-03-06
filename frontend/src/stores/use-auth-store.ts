import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * User type from backend
 */
interface User {
  usr_id: number;
  usr_email: string;
  usr_first_name?: string | null;
  usr_last_name?: string | null;
  usr_profile_picture?: string | null;
  roles?: Array<string | null> | null;
  emailVerified?: boolean | null;
}

/**
 * Auth Store State
 */
interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

/**
 * Auth Store Actions
 */
interface AuthActions {
  setUser: (user: User | null) => void;
  setLoading: (isLoading: boolean) => void;
  logout: () => void;
  reset: () => void;
}

/**
 * Auth Store
 * 
 * Global authentication state using Zustand
 * Persisted to localStorage for session persistence
 * 
 * Following rulebook: Use Zustand for global client state
 */
export const useAuthStore = create<AuthState & AuthActions>()(
  persist(
    (set) => ({
      // State
      user: null,
      isAuthenticated: false,
      isLoading: true,

      // Actions
      setUser: (user) =>
        set({
          user,
          isAuthenticated: !!user,
          isLoading: false,
        }),

      setLoading: (isLoading) =>
        set({ isLoading }),

      logout: () =>
        set({
          user: null,
          isAuthenticated: false,
          isLoading: false,
        }),

      reset: () =>
        set({
          user: null,
          isAuthenticated: false,
          isLoading: true,
        }),
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
