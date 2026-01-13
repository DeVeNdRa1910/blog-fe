'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { signinSchema, SigninInput } from '@/lib/validations/auth';
import { useSignin } from '@/hooks/useAuth';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PasswordInput from '@/components/PasswordInput';

export default function SigninPage() {
  const [error, setError] = useState<string | null>(null);
  const signinMutation = useSignin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SigninInput>({
    resolver: zodResolver(signinSchema),
  });

  const onSubmit = async (data: SigninInput) => {
    setError(null);
    try {
      // Remove confirmPassword before sending to API
      const { confirmPassword, ...signinData } = data;
      await signinMutation.mutateAsync(signinData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign up failed');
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
              Create Account
            </h2>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 rounded-md bg-red-500/10 border border-red-500/50 p-3 text-sm text-red-400"
              >
                {error}
              </motion.div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Name
                </label>
                <input
                  {...register('name')}
                  type="text"
                  id="name"
                  className={`w-full rounded-md border ${
                    errors.name
                      ? 'border-red-500/50'
                      : 'border-black-tertiary'
                  } bg-black-primary px-4 py-3 text-white placeholder-gray-500 focus:border-orange-primary focus:outline-none focus:ring-1 focus:ring-orange-primary transition-colors`}
                  placeholder="jaybant"
                />
                {errors.name && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-1 text-sm text-red-400"
                  >
                    {errors.name.message}
                  </motion.p>
                )}
              </div>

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
                  placeholder="jay@gmail.com"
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

              <PasswordInput
                id="confirmPassword"
                label="Confirm Password"
                placeholder="Confirm your password"
                register={register}
                error={errors.confirmPassword?.message}
              />

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={signinMutation.isPending}
                className="w-full rounded-md bg-orange-primary px-4 py-3 text-sm font-medium text-black-primary transition-colors hover:bg-orange-secondary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {signinMutation.isPending ? 'Creating account...' : 'Sign Up'}
              </motion.button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-400">
              Already have an account?{' '}
              <Link
                href="/login"
                className="font-medium text-orange-primary hover:text-orange-secondary transition-colors"
              >
                Login
              </Link>
            </p>
          </div>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}

