import { BlogPost, BlogPostAPI } from '@/types/blog';
import { API_BASE_URL } from '@/lib/config';
import { getAuthToken } from '@/lib/cookies';

// Get headers with auth token
function getHeaders(): HeadersInit {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  };
  
  const token = getAuthToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  return headers;
}

export interface CreateBlogInput {
  title: string;
  body: string;
  published: boolean;
}

export interface UpdateBlogInput {
  title?: string;
  body?: string;
  published?: boolean;
}

// Create a new blog
export async function createBlog(data: CreateBlogInput): Promise<string> {
  try {
    const response = await fetch(`${API_BASE_URL}/blog/`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      let errorMessage = 'Failed to create blog';
      try {
        const error = await response.json();
        errorMessage = error.detail || errorMessage;
      } catch (e) {
        errorMessage = `HTTP ${response.status}: ${response.statusText}`;
      }
      throw new Error(errorMessage);
    }

    return response.json();
  } catch (error) {
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error('Network error: Unable to connect to the server.');
    }
    throw error;
  }
}

// Get logged in user's blogs
export async function getUserBlogs(): Promise<BlogPost[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/blog/me`, {
      method: 'GET',
      headers: getHeaders(),
      cache: 'no-store',
    });

    if (!response.ok) {
      let errorMessage = 'Failed to fetch your blogs';
      try {
        const error = await response.json();
        errorMessage = error.detail || errorMessage;
      } catch (e) {
        errorMessage = `HTTP ${response.status}: ${response.statusText}`;
      }
      throw new Error(errorMessage);
    }

    const data: BlogPostAPI[] = await response.json();

    // Map API response to BlogPost format
    return data.map((post, index) => ({
      id: post.id?.toString() || `post-${index}`,
      title: post.title,
      content: post.body,
      excerpt: post.body.length > 150 ? post.body.substring(0, 150) + '...' : post.body,
      author: post.author || 'Unknown',
      publishedAt: post.publishedAt || new Date().toISOString(),
      tags: post.tags || [],
      imageUrl: post.imageUrl,
      published: post.published,
    }));
  } catch (error) {
    console.error('Error fetching user blogs:', error);
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error('Network error: Unable to connect to the server.');
    }
    throw error;
  }
}

// Get blog by ID
export async function getBlogById(id: string): Promise<BlogPost> {
  try {
    const response = await fetch(`${API_BASE_URL}/blog/${id}`, {
      method: 'GET',
      headers: getHeaders(),
      cache: 'no-store',
    });

    if (!response.ok) {
      let errorMessage = 'Failed to fetch blog';
      try {
        const error = await response.json();
        errorMessage = error.detail || errorMessage;
      } catch (e) {
        errorMessage = `HTTP ${response.status}: ${response.statusText}`;
      }
      throw new Error(errorMessage);
    }

    const data: BlogPostAPI = await response.json();

    return {
      id: data.id ? String(data.id) : id,
      title: data.title,
      content: data.body,
      excerpt: data.body.length > 150 ? data.body.substring(0, 150) + '...' : data.body,
      author: data.author || 'Unknown',
      publishedAt: data.publishedAt || new Date().toISOString(),
      tags: data.tags || [],
      imageUrl: data.imageUrl,
      published: data.published,
    };
  } catch (error) {
    console.error('Error fetching blog:', error);
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error('Network error: Unable to connect to the server.');
    }
    throw error;
  }
}

// Update blog by ID
export async function updateBlog(id: string, data: UpdateBlogInput): Promise<string> {
  try {
    const response = await fetch(`${API_BASE_URL}/blog/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      let errorMessage = 'Failed to update blog';
      try {
        const error = await response.json();
        errorMessage = error.detail || errorMessage;
      } catch (e) {
        errorMessage = `HTTP ${response.status}: ${response.statusText}`;
      }
      throw new Error(errorMessage);
    }

    return response.json();
  } catch (error) {
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error('Network error: Unable to connect to the server.');
    }
    throw error;
  }
}

// Delete blog by ID
export async function deleteBlog(id: string): Promise<void> {
  try {
    const response = await fetch(`${API_BASE_URL}/blog/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });

    if (!response.ok) {
      let errorMessage = 'Failed to delete blog';
      try {
        const error = await response.json();
        errorMessage = error.detail || errorMessage;
      } catch (e) {
        errorMessage = `HTTP ${response.status}: ${response.statusText}`;
      }
      throw new Error(errorMessage);
    }
  } catch (error) {
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error('Network error: Unable to connect to the server.');
    }
    throw error;
  }
}

