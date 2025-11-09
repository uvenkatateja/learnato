import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { socketService } from '@/lib/socket';

export const usePostSocket = (postId: string) => {
  const queryClient = useQueryClient();

  useEffect(() => {
    const socket = socketService.getSocket();
    if (!socket) return;

    // Join the post-specific room
    socket.emit('join-post', postId);

    // Listen for replies to this specific post
    const handleNewReply = () => {
      queryClient.invalidateQueries({ queryKey: ['posts', postId] });
    };

    socket.on('new-reply', handleNewReply);

    return () => {
      socket.off('new-reply', handleNewReply);
    };
  }, [postId, queryClient]);
};
