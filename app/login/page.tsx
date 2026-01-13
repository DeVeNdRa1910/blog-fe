'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, LoginInput } from '@/lib/validations/auth';
import { useLogin } from '@/hooks/useAuth';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PasswordInput from '@/components/PasswordInput';

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);
  const loginMutation = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginInput) => {
    setError(null);
    try {
      await loginMutation.mutateAsync(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div className="rounded-lg border border-black-tertiary bg-black-secondary p-8 shadow-xl">
            <h2 className="mb-6 text-center text-3xl font-bold text-white">
              Login
            </h2>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 rounded-md bg-red-500/10 border border-red-500/50 p-3 text-sm text-red-400"
              >
                <p className="font-semibold mb-1">Login Error</p>
                <p>{error}</p>
                {error.includes('Network error') && (
                  <p className="text-xs mt-2 text-gray-500">
                    Please ensure your backend server is running at http://localhost:8000
                  </p>
                )}
              </motion.div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Email
                </label>
                <input
                  {...register('email')}
                  type="email"
                  id="email"
                  className={`w-full rounded-md border ${
                    errors.email
                      ? 'border-red-500/50'
                      : 'border-black-tertiary'
                  } bg-black-primary px-4 py-3 text-white placeholder-gray-500 focus:border-orange-primary focus:outline-none focus:ring-1 focus:ring-orange-primary transition-colors`}
                  placeholder="dev@gmail.com"
                />
                {errors.email && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-1 text-sm text-red-400"
                  >
                    {errors.email.message}
                  </motion.p>
                )}
              </div>

              <PasswordInput
                id="password"
                label="Password"
                placeholder="Enter your password"
                register={register}
                error={errors.password?.message}
              />

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={loginMutation.isPending}
                className="w-full rounded-md bg-orange-primary px-4 py-3 text-sm font-medium text-black-primary transition-colors hover:bg-orange-secondary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loginMutation.isPending ? 'Logging in...' : 'Login'}
              </motion.button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-400">
              Don't have an account?{' '}
              <Link
                href="/signin"
                className="font-medium text-orange-primary hover:text-orange-secondary transition-colors"
              >
                Sign up
              </Link>
            </p>
          </div>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}

