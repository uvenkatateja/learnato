import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/api';
import type { CreatePostDto, CreateReplyDto } from '@/api';

export const useHealthCheck = () => {
  return useQuery({
    queryKey: ['health'],
    queryFn: () => api.checkHealth(),
  });
};

export const usePosts = () => {
  return useQuery({
    queryKey: ['posts'],
    queryFn: () => api.getPosts(),
  });
};

export const usePost = (id: number | string) => {
  return useQuery({
    queryKey: ['posts', id],
    queryFn: () => api.getPostById(id),
    enabled: !!id,
  });
};

export const useCreatePost = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: CreatePostDto) => api.createPost(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });
};

export const useUpvotePost = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (id: number | string) => api.upvotePost(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });
};

export const useReplyToPost = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }: { id: number | string; data: CreateReplyDto }) => 
      api.replyToPost(id, data),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['posts', variables.id] });
    },
  });
};

export const useMarkAnswered = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (id: number | string) => api.markPostAnswered(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });
};
