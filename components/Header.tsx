'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { useAuth } from '@/hooks/useAuthState';
import { useLogout } from '@/hooks/useAuth';

export default function Header() {
  const { isAuthenticated, user, isLoading } = useAuth();
  const logout = useLogout();
  const pathname = usePathname();

  // Don't show header on login/signin pages
  if (pathname === '/login' || pathname === '/signin') {
    return null;
  }

  // Show loading state while checking auth
  if (isLoading) {
    return (
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="sticky top-0 z-50 w-full border-b border-black-tertiary bg-black-secondary backdrop-blur-sm"
        style={{ backgroundColor: 'rgba(0, 0, 0, 0.9)' }}
      >
        <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="text-2xl font-bold text-orange-primary">Blog</div>
            </Link>
            <div className="text-sm text-gray-400">Loading...</div>
          </div>
        </nav>
      </motion.header>
    );
  }

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 w-full border-b border-black-tertiary bg-black-secondary backdrop-blur-sm"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.9)' }}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between relative">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 z-10">
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="text-2xl font-bold text-orange-primary"
            >
              Blog
            </motion.div>
          </Link>

          {/* Centered Navigation - Always show Home and My Blogs tabs */}
          {!isLoading && (
            <div className="absolute left-1/2 -translate-x-1/2 flex items-center space-x-8">
              <Link
                href="/"
                className={`text-sm font-medium transition-colors ${
                  pathname === '/'
                    ? 'text-orange-primary'
                    : 'text-white hover:text-orange-primary'
                }`}
              >
                Home
              </Link>
              {
                isAuthenticated &&
                <Link
                  href="/my-blogs"
                  className={`text-sm font-medium transition-colors ${
                    pathname === '/my-blogs'
                      ? 'text-orange-primary'
                      : 'text-white hover:text-orange-primary'
                  }`}
                >
                  My Blogs
                </Link>
              }
            </div>
          )}

          {/* Right Side - User Info & Logout (when authenticated) OR Login/Sign Up (when not authenticated) */}
          <div className="flex items-center space-x-4 z-10">
            {!isLoading && (
              <>
                {isAuthenticated ? (
                  <>
                    <span className="text-orange-primary font-medium text-sm">
                      {user?.name || 'User'}
                    </span>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={logout}
                      className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-700"
                    >
                      Logout
                    </motion.button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      className="text-white transition-colors hover:text-orange-primary text-sm font-medium"
                    >
                      Login
                    </Link>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Link
                        href="/signin"
                        className="inline-block rounded-md bg-orange-primary px-4 py-2 text-sm font-medium text-black-primary transition-colors hover:bg-orange-secondary"
                      >
                        Sign Up
                      </Link>
                    </motion.div>
                  </>
                )}
              </>
            )}
          </div>
        </div>
      </nav>
    </motion.header>
  );
}

