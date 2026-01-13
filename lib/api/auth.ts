import { LoginInput, SigninInput } from '@/lib/validations/auth';
import { LoginResponse, SigninResponse, AuthError } from '@/types/auth';
import { API_BASE_URL } from '@/lib/config';
import { getAuthToken, getUserFromCookie } from '@/lib/cookies';

// Get headers with auth token if available
function getAuthHeaders(): HeadersInit {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  };
  
  const token = getAuthToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  return headers;
}

export async function login(credentials: LoginInput): Promise<LoginResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      let errorMessage = 'Login failed';
      try {
        const error: AuthError = await response.json();
        errorMessage = error.detail || errorMessage;
      } catch (e) {
        errorMessage = `HTTP ${response.status}: ${response.statusText}`;
      }
      throw new Error(errorMessage);
    }

    return response.json();
  } catch (error) {
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error('Network error: Unable to connect to the server. Please check if the backend is running.');
    }
    throw error;
  }
}

// Type for API payload (excludes confirmPassword)
type SigninPayload = Omit<SigninInput, 'confirmPassword'>;

export async function signin(userData: SigninPayload): Promise<SigninResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/signin`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      let errorMessage = 'Sign up failed';
      try {
        const error: AuthError = await response.json();
        errorMessage = error.detail || errorMessage;
      } catch (e) {
        errorMessage = `HTTP ${response.status}: ${response.statusText}`;
      }
      throw new Error(errorMessage);
    }

    return response.json();
  } catch (error) {
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error('Network error: Unable to connect to the server. Please check if the backend is running.');
    }
    throw error;
  }
}

// Verify JWT token and get current user
export async function verifyToken(): Promise<{ id: string; name: string; email: string } | null> {
  try {
    const token = getAuthToken();
    if (!token) {
      return null;
    }

    // First, try to get user from cookies (set during login)
    const userFromStorage = getUserFromCookie();

    // Verify token by calling an authenticated endpoint
    // Use /blog/me since we know it requires authentication
    try {
      const response = await fetch(`${API_BASE_URL}/blog/me`, {
        method: 'GET',
        headers: getAuthHeaders(),
        cache: 'no-store',
      });

      if (response.ok) {
        // Token is valid - return user from storage (set during login)
        if (userFromStorage) {
          return userFromStorage;
        }
        // If we don't have user in storage, try to get from response or return null
        // This shouldn't happen if login worked correctly
        return null;
      } else if (response.status === 401 || response.status === 403) {
        // Token is invalid or expired
        console.log('Token validation failed: 401/403 response');
        return null;
      } else {
        // Other error - might be network issue, but token might still be valid
        // Return user from storage if available
        console.warn('Token validation returned non-200 status:', response.status);
        return userFromStorage;
      }
    } catch (error) {
      // Network error - if we have user in storage, assume token is still valid
      // (might be offline or backend down)
      console.warn('Error verifying token (network issue):', error);
      // Return user from storage if available, otherwise null
      return userFromStorage;
    }
  } catch (error) {
    console.error('Error verifying token:', error);
    return null;
  }
}

