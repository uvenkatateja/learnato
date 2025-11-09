import { MessageSquare } from 'lucide-react';
import { PostCard } from './PostCard';
import { Card, CardContent } from '@/components/ui/card';
import type { Post } from '@/api';

interface PostListProps {
  posts: Post[];
  onUpvote: (id: number) => void;
}

export function PostList({ posts, onUpvote }: PostListProps) {
  if (!posts.length) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <MessageSquare className="h-12 w-12 text-muted-foreground/50 mb-4" />
          <h3 className="text-lg font-semibold mb-2">No discussions yet</h3>
          <p className="text-sm text-muted-foreground text-center max-w-sm">
            Be the first to start a discussion! Share your questions and insights with the community.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} onUpvote={onUpvote} />
      ))}
    </div>
  );
}
