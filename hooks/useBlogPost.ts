import { useQuery } from '@tanstack/react-query';
import { getBlogById } from '@/lib/api/blog';
import { BlogPost } from '@/types/blog';

export function useBlogPost(id: string) {
  return useQuery<BlogPost>({
    queryKey: ['blogPost', id],
    queryFn: () => getBlogById(id),
    enabled: !!id,
  });
}

