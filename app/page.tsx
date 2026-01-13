'use client';

import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BlogCard from '@/components/BlogCard';
import { useBlogPosts } from '@/hooks/useBlogPosts';

export default function Home() {
  const { data, isLoading, error } = useBlogPosts();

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
                Welcome to{' '}
                <span className="bg-gradient-to-r from-orange-primary to-orange-secondary bg-clip-text text-transparent">
                  Our Blog
                </span>
              </motion.h1>
              <motion.p
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mx-auto max-w-2xl text-xl text-gray-400"
              >
                Discover amazing articles, tutorials, and insights about web development, technology, and more.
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
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12 text-3xl font-bold text-white"
          >
            Latest Posts
          </motion.h2>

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
              <p className="font-semibold mb-2">Failed to load blog posts</p>
              <p className="text-sm">{error instanceof Error ? error.message : 'Please try again later.'}</p>
              <p className="text-xs mt-2 text-gray-500">
                Make sure your backend is running at http://localhost:8000
              </p>
            </div>
          )}

          {data && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {data.posts.map((post, index) => (
                <BlogCard key={post.id} post={post} index={index} />
              ))}
            </div>
          )}

          {data && data.posts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">No posts available yet.</p>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
