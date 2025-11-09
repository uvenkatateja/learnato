import { Link } from 'react-router-dom';
import { ArrowBigUp } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { Post } from '@/api';

interface PostCardProps {
  post: Post;
  onUpvote: (id: number) => void;
  hasVoted?: boolean;
}

export function PostCard({ post, onUpvote, hasVoted }: PostCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex gap-4">
          <Button
            variant={hasVoted ? "default" : "ghost"}
            size="sm"
            onClick={() => onUpvote(post.id)}
            className={cn(
              "flex flex-col h-auto py-2 px-3 gap-1",
              hasVoted && "bg-primary text-primary-foreground"
            )}
          >
            <ArrowBigUp className={cn("h-5 w-5", hasVoted && "fill-current")} />
            <span className="text-sm font-semibold">{post.votes}</span>
          </Button>
          
          <div className="flex-1 min-w-0">
            <Link to={`/posts/${post.id}`}>
              <h3 className="text-lg font-semibold hover:text-primary transition-colors line-clamp-2">
                {post.title}
              </h3>
            </Link>
            <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
              {post.content}
            </p>
            <div className="flex items-center gap-3 mt-3 flex-wrap">
              <span className="text-xs text-muted-foreground">
                by {post.user_name}
              </span>
              {post.is_answered && (
                <Badge variant="secondary" className="text-green-600">
                  ✓ Answered
                </Badge>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
