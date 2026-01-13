import { BlogPost, BlogListResponse, BlogPostAPI } from '@/types/blog';
import { LoginInput, SigninInput } from '@/lib/validations/auth';
import { LoginResponse, SigninResponse, AuthError } from '@/types/auth';
import { API_BASE_URL } from '@/lib/config';
import { getAuthToken } from '@/lib/cookies';

// Get headers with auth token if available
function getHeaders(): HeadersInit {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    'accept': 'application/json',
  };
  
  const token = getAuthToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  return headers;
}

export async function fetchBlogPosts(page = 1, limit = 10): Promise<BlogListResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/blog/`, {
      method: 'GET',
      headers: getHeaders(),
      cache: 'no-store', // Prevent caching issues
    });

    if (!response.ok) {
      let errorMessage = 'Failed to fetch posts';
      try {
        const errorData = await response.json();
        errorMessage = errorData.detail || errorData.message || errorMessage;
      } catch (e) {
        errorMessage = `HTTP ${response.status}: ${response.statusText}`;
      }
      throw new Error(errorMessage);
    }

    const data: BlogPostAPI[] = await response.json();

    // Map API response to BlogPost format
    const posts: BlogPost[] = data.map((post, index) => ({
      id: post.id ? String(post.id) : `post-${index}`,
      title: post.title,
      content: post.body,
      excerpt: post.body.length > 150 ? post.body.substring(0, 150) + '...' : post.body,
      author: post.author || 'Unknown',
      publishedAt: post.publishedAt || new Date().toISOString(),
      tags: post.tags || [],
      imageUrl: post.imageUrl,
      published: post.published,
    }));

    return {
      posts,
      total: posts.length,
      page,
      limit,
    };
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error('Network error: Unable to connect to the server. Please check if the backend is running at ' + API_BASE_URL);
    }
    throw error;
  }
}

export async function fetchBlogPost(id: string): Promise<BlogPost> {
  // For now, return mock data. Replace with actual API call later
  // const response = await fetch(`${API_BASE_URL}/api/posts/${id}`);
  // if (!response.ok) throw new Error('Failed to fetch post');
  // return response.json();

  // Mock data for demonstration
  return new Promise((resolve) => {
    setTimeout(() => {
      const posts = [
        {
          id: '1',
          title: 'Getting Started with Next.js 14',
          content: `
# Getting Started with Next.js 14

Next.js 14 brings exciting new features that make building web applications even more enjoyable. In this comprehensive guide, we'll explore the latest updates and how to leverage them in your projects.

## What's New in Next.js 14

### Server Components by Default
Next.js 14 makes Server Components the default, which means better performance out of the box. Server Components allow you to fetch data directly on the server, reducing client-side JavaScript and improving load times.

### Improved Caching
The new caching strategies provide more granular control over how your data is cached, leading to better performance and user experience.

### Enhanced Developer Experience
With better TypeScript support and improved error messages, developing with Next.js 14 is smoother than ever.

## Getting Started

To start a new Next.js 14 project, simply run:

\`\`\`bash
npx create-next-app@latest my-app
\`\`\`

This will create a new Next.js project with all the latest features configured.

## Conclusion

Next.js 14 represents a significant step forward in React-based web development. The new features make it easier to build fast, scalable applications while maintaining a great developer experience.
          `,
          excerpt: 'Learn how to build modern web applications with Next.js 14 and its latest features.',
          author: 'John Doe',
          publishedAt: new Date().toISOString(),
          tags: ['Next.js', 'React', 'Web Development'],
          imageUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop',
        },
        {
          id: '2',
          title: 'Mastering TypeScript in 2024',
          content: `
# Mastering TypeScript in 2024

TypeScript has become the standard for building large-scale JavaScript applications. This guide will help you master TypeScript and use it effectively in your projects.

## Why TypeScript?

TypeScript provides static type checking, which helps catch errors before runtime. It also improves code maintainability and provides better IDE support.

## Key Features

- Static type checking
- Enhanced IDE support
- Better code documentation
- Improved refactoring capabilities

## Best Practices

1. Always enable strict mode
2. Use interfaces for object shapes
3. Leverage type inference
4. Use generics for reusable code
          `,
          excerpt: 'A comprehensive guide to TypeScript features and best practices for modern development.',
          author: 'Jane Smith',
          publishedAt: new Date(Date.now() - 86400000).toISOString(),
          tags: ['TypeScript', 'Programming'],
          imageUrl: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=400&fit=crop',
        },
        {
          id: '3',
          title: 'Building Beautiful UIs with Tailwind CSS',
          content: `
# Building Beautiful UIs with Tailwind CSS

Tailwind CSS revolutionizes how we style web applications. Instead of writing custom CSS, you use utility classes to build your designs.

## What is Tailwind CSS?

Tailwind CSS is a utility-first CSS framework that provides low-level utility classes to build custom designs directly in your markup.

## Benefits

- Rapid development
- Consistent design system
- Small bundle size
- Highly customizable

## Getting Started

Install Tailwind CSS in your project:

\`\`\`bash
npm install -D tailwindcss
npx tailwindcss init
\`\`\`

Then configure your tailwind.config.js and start using utility classes!
          `,
          excerpt: 'Discover how to create stunning user interfaces using Tailwind CSS utility classes.',
          author: 'Mike Johnson',
          publishedAt: new Date(Date.now() - 172800000).toISOString(),
          tags: ['CSS', 'Tailwind', 'Design'],
          imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=400&fit=crop',
        },
      ];
      const post = posts.find((p) => p.id === id) || posts[0];
      resolve(post);
    }, 300);
  });
}

