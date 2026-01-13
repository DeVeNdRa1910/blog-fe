'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/hooks/useAuthState';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BlogCardWithActions from '@/components/BlogCardWithActions';
import BlogForm from '@/components/BlogForm';
import { useUserBlogs } from '@/hooks/useUserBlogs';
import {
  useCreateBlog,
  useUpdateBlog,
  useDeleteBlog,
} from '@/hooks/useBlogOperations';
import { CreateBlogInput, UpdateBlogInput } from '@/lib/api/blog';
import { BlogPost } from '@/types/blog';
import Link from 'next/link';

export default function MyBlogsPage() {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const { data: blogs, isLoading, error } = useUserBlogs();
  const createBlogMutation = useCreateBlog();
  const updateBlogMutation = useUpdateBlog();
  const deleteBlogMutation = useDeleteBlog();

  const [showForm, setShowForm] = useState(false);
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  if (authLoading) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="text-gray-400">Loading...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const handleCreate = async (data: CreateBlogInput) => {
    await createBlogMutation.mutateAsync(data);
    setShowForm(false);
  };

  const handleUpdate = async (data: CreateBlogInput) => {
    if (editingBlog) {
      const updateData: UpdateBlogInput = {
        title: data.title,
        body: data.body,
        published: data.published,
      };
      await updateBlogMutation.mutateAsync({ id: editingBlog.id, data: updateData });
      setEditingBlog(null);
      setShowForm(false);
    }
  };

  const handleFormSubmit = async (data: CreateBlogInput) => {
    if (editingBlog) {
      await handleUpdate(data);
    } else {
      await handleCreate(data);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this blog?')) {
      setDeletingId(id);
      try {
        await deleteBlogMutation.mutateAsync(id);
      } catch (err) {
        console.error('Failed to delete blog:', err);
      } finally {
        setDeletingId(null);
      }
    }
  };

  const handleEdit = (post: BlogPost) => {
    setEditingBlog(post);
    setShowForm(true);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingBlog(null);
  };

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="mb-4 text-4xl font-bold text-white">
              Authentication Required
            </h1>
            <p className="mb-8 text-gray-400">
              Please log in to view your blogs.
            </p>
            <Link
              href="/login"
              className="inline-block rounded-md bg-orange-primary px-6 py-3 text-black-primary font-medium transition-colors hover:bg-orange-secondary"
            >
              Go to Login
            </Link>
          </motion.div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden border-b border-black-tertiary bg-gradient-to-br from-black-primary via-black-secondary to-black-primary"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24">
            <div className="text-center">
              <motion.h1
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mb-6 text-5xl font-bold text-white sm:text-6xl lg:text-7xl"
              >
                My{' '}
                <span className="bg-gradient-to-r from-orange-primary to-orange-secondary bg-clip-text text-transparent">
                  Blogs
                </span>
              </motion.h1>
              <motion.p
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mx-auto max-w-2xl text-xl text-gray-400"
              >
                Manage and view all your blog posts in one place.
              </motion.p>
            </div>
          </div>
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-orange-primary/10 blur-3xl" />
            <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-orange-secondary/10 blur-3xl" />
          </div>
        </motion.section>

        {/* Blog Posts Section */}
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12 flex items-center justify-between"
          >
            <h2 className="text-3xl font-bold text-white">Your Blog Posts</h2>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setEditingBlog(null);
                setShowForm(true);
              }}
              className="rounded-md bg-orange-primary px-4 py-2 text-sm font-medium text-black-primary transition-colors hover:bg-orange-secondary"
            >
              Create New Blog
            </motion.button>
          </motion.div>

          {isLoading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-96 animate-pulse rounded-lg bg-black-secondary"
                />
              ))}
            </div>
          )}

          {error && (
            <div className="rounded-lg border border-red-500/50 bg-red-500/10 p-4 text-red-400">
              <p className="font-semibold mb-2">Failed to load your blogs</p>
              <p className="text-sm">{error instanceof Error ? error.message : 'Please try again later.'}</p>
            </div>
          )}

          {blogs && blogs.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogs.map((post, index) => (
                <BlogCardWithActions
                  key={post.id}
                  post={post}
                  index={index}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}

          {blogs && blogs.length === 0 && !isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-12"
            >
              <p className="text-gray-400 text-lg mb-4">
                You haven't created any blog posts yet.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setEditingBlog(null);
                  setShowForm(true);
                }}
                className="rounded-md bg-orange-primary px-6 py-3 text-sm font-medium text-black-primary transition-colors hover:bg-orange-secondary"
              >
                Create Your First Blog
              </motion.button>
            </motion.div>
          )}

          {showForm && (
            <BlogForm
              onSubmit={handleFormSubmit}
              onCancel={handleCancelForm}
              initialData={editingBlog || undefined}
              isEditing={!!editingBlog}
            />
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}

