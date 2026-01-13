import { create } from 'zustand';
import { verifyToken } from '@/lib/api/auth';
import { getAuthToken, getUserFromCookie, setUserInCookie, removeAuthToken, removeUserFromCookie } from '@/lib/cookies';

export interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  logout: () => void;
  initialize: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  setUser: (user) =>
    set({
      user,
      isAuthenticated: !!user,
      isLoading: false,
    }),
  setLoading: (loading) => set({ isLoading: loading }),
  logout: () => {
    if (typeof window !== 'undefined') {
      removeAuthToken();
      removeUserFromCookie();
    }
    set({
      user: null,
      isAuthenticated: false,
      isLoading: false,
    });
  },
  initialize: async () => {
    if (typeof window !== 'undefined') {
      const token = getAuthToken();
      const user = getUserFromCookie();
      
      // If we have both token and user in cookies, set them optimistically
      // Then verify in the background
      if (token && user) {
        // Set user optimistically first (for immediate UI update)
        set({
          user,
          isAuthenticated: true,
          isLoading: false,
        });
        
        // Then verify token in background
        verifyToken()
          .then((verifiedUser) => {
            if (verifiedUser) {
              // Token is valid, update state
              set({
                user: verifiedUser,
                isAuthenticated: true,
                isLoading: false,
              });
            } else {
              // Token is invalid, clear everything
              console.log('Token validation failed, clearing auth state');
              removeAuthToken();
              removeUserFromCookie();
              set({
                user: null,
                isAuthenticated: false,
                isLoading: false,
              });
            }
          })
          .catch((error) => {
            console.error('Error verifying token:', error);
            // On network error, keep the user logged in (optimistic)
            // Only clear if it's an authentication error
            // For now, we'll keep them logged in if token exists
          });
        return;
      } else if (token) {
        // We have token but no user - try to verify
        try {
          const verifiedUser = await verifyToken();
          if (verifiedUser) {
            setUserInCookie(verifiedUser);
            set({
              user: verifiedUser,
              isAuthenticated: true,
              isLoading: false,
            });
            return;
          }
        } catch (error) {
          console.error('Error verifying token:', error);
        }
        // If verification fails, clear token
        removeAuthToken();
      } else {
        // No token, clear any stale user data
        removeUserFromCookie();
      }
    }
    set({
      user: null,
      isAuthenticated: false,
      isLoading: false,
    });
  },
}));

