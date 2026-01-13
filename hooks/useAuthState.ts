'use client';

import { useAuthStore } from '@/store/authStore';

/**
 * Hook to access authentication state
 * Returns user, authentication status, and loading state
 */
export function useAuth() {
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isLoading = useAuthStore((state) => state.isLoading);

  return {
    user,
    isAuthenticated,
    isLoading,
  };
}

