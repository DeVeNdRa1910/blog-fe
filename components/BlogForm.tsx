'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { CreateBlogInput, UpdateBlogInput } from '@/lib/api/blog';
import { BlogPost } from '@/types/blog';

interface BlogFormProps {
  onSubmit: (data: CreateBlogInput) => Promise<void>;
  onCancel: () => void;
  initialData?: BlogPost;
  isEditing?: boolean;
}

export default function BlogForm({
  onSubmit,
  onCancel,
  initialData,
  isEditing = false,
}: BlogFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CreateBlogInput>({
    defaultValues: {
      title: initialData?.title || '',
      body: initialData?.content || '',
      published: initialData?.published ?? true,
    },
  });

  useEffect(() => {
    if (initialData) {
      reset({
        title: initialData.title,
        body: initialData.content,
        published: initialData.published ?? true,
      });
    }
  }, [initialData, reset]);

  const onFormSubmit = async (data: CreateBlogInput) => {
    setError(null);
    setIsSubmitting(true);
    try {
      await onSubmit(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save blog');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black-primary/80 backdrop-blur-sm p-4"
      onClick={onCancel}
    >
      <motion.div
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl rounded-lg border border-black-tertiary bg-black-secondary p-8 shadow-xl"
      >
        <h2 className="mb-6 text-2xl font-bold text-white">
          {isEditing ? 'Edit Blog' : 'Create New Blog'}
        </h2>

        {error && (
          <div className="mb-4 rounded-md bg-red-500/10 border border-red-500/50 p-3 text-sm text-red-400">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
          <div>
            <label
              htmlFor="title"
              className="block text-sm font-medium text-gray-300 mb-2"
            >
              Title
            </label>
            <input
              {...register('title', { required: 'Title is required' })}
              type="text"
              id="title"
              className={`w-full rounded-md border ${
                errors.title ? 'border-red-500/50' : 'border-black-tertiary'
              } bg-black-primary px-4 py-3 text-white placeholder-gray-500 focus:border-orange-primary focus:outline-none focus:ring-1 focus:ring-orange-primary transition-colors`}
              placeholder="Enter blog title"
            />
            {errors.title && (
              <p className="mt-1 text-sm text-red-400">{errors.title.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="body"
              className="block text-sm font-medium text-gray-300 mb-2"
            >
              Content
            </label>
            <textarea
              {...register('body', { required: 'Content is required' })}
              id="body"
              rows={10}
              className={`w-full rounded-md border ${
                errors.body ? 'border-red-500/50' : 'border-black-tertiary'
              } bg-black-primary px-4 py-3 text-white placeholder-gray-500 focus:border-orange-primary focus:outline-none focus:ring-1 focus:ring-orange-primary transition-colors resize-none`}
              placeholder="Write your blog content here..."
            />
            {errors.body && (
              <p className="mt-1 text-sm text-red-400">{errors.body.message}</p>
            )}
          </div>

          <div className="flex items-center">
            <input
              {...register('published')}
              type="checkbox"
              id="published"
              className="h-4 w-4 rounded border-black-tertiary bg-black-primary text-orange-primary focus:ring-orange-primary"
            />
            <label
              htmlFor="published"
              className="ml-2 text-sm text-gray-300"
            >
              Publish immediately
            </label>
          </div>

          <div className="flex justify-end space-x-4">
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onCancel}
              className="rounded-md border border-black-tertiary bg-black-primary px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-black-tertiary"
            >
              Cancel
            </motion.button>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              disabled={isSubmitting}
              className="rounded-md bg-orange-primary px-6 py-2 text-sm font-medium text-black-primary transition-colors hover:bg-orange-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting
                ? isEditing
                  ? 'Updating...'
                  : 'Creating...'
                : isEditing
                ? 'Update Blog'
                : 'Create Blog'}
            </motion.button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}

