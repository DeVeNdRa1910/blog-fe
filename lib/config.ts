/**
 * API Configuration
 * 
 * The backend base URL is read from the NEXT_PUBLIC_API_URL environment variable.
 * 
 * To set it, create a .env.local file in the root directory with:
 * NEXT_PUBLIC_API_URL=http://localhost:8000
 */

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

// Validate that the API URL is set
if (typeof window === 'undefined' && !process.env.NEXT_PUBLIC_API_URL) {
  console.warn(
    '⚠️  NEXT_PUBLIC_API_URL is not set. Using default: http://localhost:8000'
  );
}

