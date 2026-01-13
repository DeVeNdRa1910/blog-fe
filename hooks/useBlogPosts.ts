import { useQuery } from '@tanstack/react-query';
import { fetchBlogPosts } from '@/lib/api';
import { BlogListResponse } from '@/types/blog';

export function useBlogPosts(page = 1, limit = 10) {
  return useQuery<BlogListResponse>({
    queryKey: ['blogPosts', page, limit],
    queryFn: () => fetchBlogPosts(page, limit),
  });
}

