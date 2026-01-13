import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getUserBlogs } from '@/lib/api/blog';
import { BlogPost } from '@/types/blog';

export function useUserBlogs() {
  return useQuery<BlogPost[]>({
    queryKey: ['userBlogs'],
    queryFn: () => getUserBlogs(),
  });
}

export function useRefreshUserBlogs() {
  const queryClient = useQueryClient();
  return () => {
    queryClient.invalidateQueries({ queryKey: ['userBlogs'] });
  };
}

