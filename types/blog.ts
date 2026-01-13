// API Response structure from backend
export interface BlogPostAPI {
  id?: number | string;
  title: string;
  body: string;
  published?: boolean;
  user_id?: number;
  author?: string;
  publishedAt?: string;
  tags?: string[];
  imageUrl?: string;
  [key: string]: any; // Allow additional fields from API
}

// Frontend BlogPost structure
export interface BlogPost {
  id: string;
  title: string;
  content: string;
  excerpt?: string;
  author?: string;
  publishedAt?: string;
  updatedAt?: string;
  tags?: string[];
  imageUrl?: string;
  published?: boolean;
}

export interface BlogListResponse {
  posts: BlogPost[];
  total?: number;
  page?: number;
  limit?: number;
}

