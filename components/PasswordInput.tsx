'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

interface PasswordInputProps {
  id: string;
  label: string;
  placeholder?: string;
  register: any;
  error?: string;
  className?: string;
}

export default function PasswordInput({
  id,
  label,
  placeholder = 'Enter your password',
  register,
  error,
  className = '',
}: PasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="block text-sm font-medium text-gray-300 mb-2"
      >
        {label}
      </label>
      <div className="relative">
        <input
          {...register(id)}
          type={showPassword ? 'text' : 'password'}
          id={id}
          className={`w-full rounded-md border ${
            error ? 'border-red-500/50' : 'border-black-tertiary'
          } bg-black-primary px-4 py-3 pr-12 text-white placeholder-gray-500 focus:border-orange-primary focus:outline-none focus:ring-1 focus:ring-orange-primary transition-colors`}
          placeholder={placeholder}
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-orange-primary transition-colors focus:outline-none"
          aria-label={showPassword ? 'Hide password' : 'Show password'}
        >
          {showPassword ? (
            <motion.svg
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.29 3.29m0 0L3 3m3.29 3.29L3 3m0 0l18 18m0 0l-3.29-3.29m3.29 3.29L21 21"
              />
            </motion.svg>
          ) : (
            <motion.svg
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
              />
            </motion.svg>
          )}
        </button>
      </div>
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-1 text-sm text-red-400"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}

