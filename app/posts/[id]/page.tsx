'use client';

import { use } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useBlogPost } from '@/hooks/useBlogPost';
import { parseMarkdown } from '@/lib/markdown';

export default function BlogPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { data: post, isLoading, error } = useBlogPost(id);

  if (isLoading) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="mx-auto max-w-4xl">
            <div className="h-96 animate-pulse rounded-lg bg-black-secondary mb-8" />
            <div className="space-y-4">
              <div className="h-8 animate-pulse rounded bg-black-secondary" />
              <div className="h-8 animate-pulse rounded bg-black-secondary w-3/4" />
              <div className="h-4 animate-pulse rounded bg-black-secondary" />
              <div className="h-4 animate-pulse rounded bg-black-secondary" />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-4 text-4xl font-bold text-white">Post Not Found</h1>
            <p className="mb-8 text-gray-400">
              The blog post you're looking for doesn't exist.
            </p>
            <Link
              href="/"
              className="inline-block rounded-md bg-orange-primary px-6 py-3 text-black-primary font-medium transition-colors hover:bg-orange-secondary"
            >
              Back to Home
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Image */}
        {post.imageUrl && (
          <motion.div
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative h-96 w-full overflow-hidden"
          >
            <img
              src={post.imageUrl}
              alt={post.title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black-primary via-black-primary/50 to-transparent" />
          </motion.div>
        )}

        <article className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="mx-auto max-w-4xl">
            {/* Back Button */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-8"
            >
              <Link
                href="/"
                className="inline-flex items-center text-orange-primary transition-colors hover:text-orange-secondary"
              >
                <svg
                  className="mr-2 h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                Back to Posts
              </Link>
            </motion.div>

            {/* Post Header */}
            <motion.header
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-8"
            >
              {post.tags && post.tags.length > 0 && (
                <div className="mb-4 flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-black-secondary border border-orange-primary/30 px-3 py-1 text-sm text-orange-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              <h1 className="mb-4 text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
                {post.title}
              </h1>
              {(post.author || post.publishedAt) && (
                <div className="flex items-center gap-4 text-gray-400">
                  {post.author && <span>{post.author}</span>}
                  {post.author && post.publishedAt && <span>•</span>}
                  {post.publishedAt && (
                    <time dateTime={post.publishedAt}>
                      {new Date(post.publishedAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </time>
                  )}
                </div>
              )}
            </motion.header>

            {/* Post Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="prose prose-invert prose-lg max-w-none prose-headings:text-white prose-p:text-gray-300 prose-a:text-orange-primary prose-a:no-underline hover:prose-a:text-orange-secondary prose-strong:text-white prose-code:text-orange-primary prose-code:bg-black-secondary prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-pre:bg-black-secondary prose-pre:border prose-pre:border-black-tertiary prose-pre:text-orange-primary"
              dangerouslySetInnerHTML={{
                __html: parseMarkdown(post.content),
              }}
            />
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}

