'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { BlogPost } from '@/types/blog';

interface BlogCardProps {
  post: BlogPost;
  index: number;
}

export default function BlogCard({ post, index }: BlogCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group relative overflow-hidden rounded-lg border border-black-tertiary bg-black-secondary transition-all duration-300 hover:border-orange-primary"
    >
      {post.imageUrl && (
        <div className="relative h-48 w-full overflow-hidden">
          <motion.img
            src={post.imageUrl}
            alt={post.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            whileHover={{ scale: 1.1 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black-primary/80 to-transparent" />
        </div>
      )}
      <div className="p-6">
        {(post.publishedAt || post.author) && (
          <div className="mb-3 flex items-center gap-2 text-sm text-gray-400">
            {post.publishedAt && (
              <>
                <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
                {post.author && <span>•</span>}
              </>
            )}
            {post.author && <span>{post.author}</span>}
          </div>
        )}
        <Link href={`/posts/${post.id}`}>
          <h2 className="mb-3 text-2xl font-bold text-white transition-colors group-hover:text-orange-primary">
            {post.title}
          </h2>
        </Link>
        {post.excerpt && (
          <p className="mb-4 line-clamp-3 text-gray-400">{post.excerpt}</p>
        )}
        {post.tags && post.tags.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-black-tertiary px-3 py-1 text-xs text-orange-primary"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        <Link href={`/posts/${post.id}`}>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="text-orange-primary transition-colors hover:text-orange-secondary"
          >
            Read more →
          </motion.button>
        </Link>
      </div>
    </motion.article>
  );
}

