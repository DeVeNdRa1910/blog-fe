import { useMutation, useQueryClient } from '@tanstack/react-query';
import { login as loginApi, signin as signinApi, verifyToken } from '@/lib/api/auth';
import { LoginInput, SigninInput } from '@/lib/validations/auth';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { setAuthToken, setUserInCookie } from '@/lib/cookies';

/**
 * Decode JWT token to extract payload
 */
function decodeJWTToken(token: string): any {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch (e) {
    console.error('Failed to decode JWT:', e);
    return null;
  }
}

export function useLogin() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);

  return useMutation({
    mutationFn: (credentials: LoginInput) => loginApi(credentials),
    onSuccess: async (data) => {
      console.log('Login response:', data);
      
      // Store token in cookies FIRST - this is critical
      if (typeof window !== 'undefined') {
        console.log('Storing token in cookie...', data.access_token.substring(0, 20) + '...');
        setAuthToken(data.access_token);
        
        // Decode JWT to get user email from token (sub field contains email)
        const tokenPayload = decodeJWTToken(data.access_token);
        console.log('Decoded token payload:', tokenPayload);
        const userEmail = tokenPayload?.sub || tokenPayload?.email || '';
        
        if (data.user) {
          // If user data is in response, use it
          const user = {
            id: String(data.user.id),
            name: data.user.name,
            email: data.user.email,
          };
          setUserInCookie(user);
          setUser(user);
          console.log('User set from response:', user);
        } else if (userEmail) {
          // Create user from JWT token payload
          const user = {
            id: userEmail,
            name: userEmail.split('@')[0],
            email: userEmail,
          };
          setUserInCookie(user);
          setUser(user);
          console.log('User created from JWT token:', user);
        } else {
          console.warn('No user data available, will try to fetch via API');
          // Try to get user info via API after a short delay
          setTimeout(async () => {
            try {
              const user = await verifyToken();
              if (user) {
                setUserInCookie(user);
                setUser(user);
                console.log('User fetched via API:', user);
              } else {
                console.error('Failed to fetch user info');
              }
            } catch (error) {
              console.error('Error fetching user info after login:', error);
            }
          }, 1000);
        }
        
        // Dispatch custom event to update auth state in other tabs
        window.dispatchEvent(new Event('auth-storage-change'));
      }
      queryClient.invalidateQueries({ queryKey: ['auth'] });
      router.push('/');
    },
  });
}

export function useSignin() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: (userData: Omit<SigninInput, 'confirmPassword'>) =>
      signinApi(userData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['auth'] });
      router.push('/login');
    },
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);

  return () => {
    // logout() in the store already handles localStorage cleanup
    logout();
    // Dispatch custom event to update auth state in other tabs
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('auth-storage-change'));
    }
    queryClient.clear();
    router.push('/');
  };
}

