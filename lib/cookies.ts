/**
 * Cookie utility functions for managing authentication tokens
 */

const COOKIE_NAME = 'auth_token';
const USER_COOKIE_NAME = 'user';

/**
 * Set a cookie with the given name, value, and expiration days
 */
function setCookie(name: string, value: string, days: number = 7): void {
  if (typeof window === 'undefined') return;
  
  const expires = new Date();
  expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);
  
  // URL encode the value to handle special characters in JWT tokens
  const encodedValue = encodeURIComponent(value);
  
  document.cookie = `${name}=${encodedValue};expires=${expires.toUTCString()};path=/;SameSite=Lax`;
}

/**
 * Get a cookie value by name
 */
function getCookie(name: string): string | null {
  if (typeof window === 'undefined') return null;
  
  const nameEQ = name + '=';
  const ca = document.cookie.split(';');
  
  for (let i = 0; i < ca.length; i++) {
    let c = ca[i];
    while (c.charAt(0) === ' ') c = c.substring(1, c.length);
    if (c.indexOf(nameEQ) === 0) {
      const value = c.substring(nameEQ.length, c.length);
      // URL decode the value
      return decodeURIComponent(value);
    }
  }
  
  return null;
}

/**
 * Delete a cookie by name
 */
function deleteCookie(name: string): void {
  if (typeof window === 'undefined') return;
  
  document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;`;
}

/**
 * Get the authentication token from cookies
 */
export function getAuthToken(): string | null {
  return getCookie(COOKIE_NAME);
}

/**
 * Set the authentication token in cookies
 */
export function setAuthToken(token: string, days: number = 7): void {
  if (!token) {
    console.error('Cannot set empty token');
    return;
  }
  
  // Set the cookie - ensure it's set synchronously
  setCookie(COOKIE_NAME, token, days);
  
  // Immediately verify (synchronous check)
  const allCookies = typeof window !== 'undefined' ? document.cookie : '';
  if (allCookies.includes(COOKIE_NAME + '=')) {
    console.log('✓ Auth token cookie set successfully');
  } else {
    console.error('✗ Failed to set auth token cookie');
    console.error('All cookies:', allCookies);
  }
}

/**
 * Remove the authentication token from cookies
 */
export function removeAuthToken(): void {
  deleteCookie(COOKIE_NAME);
}

/**
 * Get user data from cookies
 */
export function getUserFromCookie(): { id: string; name: string; email: string } | null {
  const userStr = getCookie(USER_COOKIE_NAME);
  if (!userStr) return null;
  
  try {
    const user = JSON.parse(userStr);
    if (user && user.id && user.name && user.email) {
      return {
        id: String(user.id),
        name: user.name,
        email: user.email,
      };
    }
  } catch (e) {
    console.error('Failed to parse user from cookie:', e);
  }
  
  return null;
}

/**
 * Set user data in cookies
 */
export function setUserInCookie(user: { id: string; name: string; email: string }, days: number = 7): void {
  setCookie(USER_COOKIE_NAME, JSON.stringify(user), days);
}

/**
 * Remove user data from cookies
 */
export function removeUserFromCookie(): void {
  deleteCookie(USER_COOKIE_NAME);
}

