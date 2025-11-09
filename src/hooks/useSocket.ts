import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { socketService } from '@/lib/socket';

export const useSocket = () => {
  const queryClient = useQueryClient();

  useEffect(() => {
    const socket = socketService.connect();

    // Listen for new posts
    const handleNewPost = () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    };

    // Listen for post updates (upvotes, answered)
    const handlePostUpdate = () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    };

    // Listen for new replies
    const handleNewReply = (reply: any) => {
      // Invalidate the specific post
      if (reply.post_id) {
        queryClient.invalidateQueries({ queryKey: ['posts', reply.post_id.toString()] });
      }
      // Also invalidate all posts to update reply counts
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    };

    socket.on('new-post', handleNewPost);
    socket.on('post-updated', handlePostUpdate);
    socket.on('new-reply', handleNewReply);

    return () => {
      socket.off('new-post', handleNewPost);
      socket.off('post-updated', handlePostUpdate);
      socket.off('new-reply', handleNewReply);
    };
  }, [queryClient]);
};
