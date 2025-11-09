import { MessageCircle } from 'lucide-react';
import { ReplyCard } from './ReplyCard';
import type { Reply } from '@/api';

interface ReplyListProps {
  replies: Reply[];
}

export function ReplyList({ replies }: ReplyListProps) {
  if (!replies.length) {
    return (
      <div className="flex flex-col items-center py-8 text-center">
        <MessageCircle className="h-8 w-8 text-muted-foreground/50 mb-2" />
        <p className="text-sm text-muted-foreground">
          No replies yet. Be the first to reply!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {replies.map((reply) => (
        <ReplyCard key={reply.id} reply={reply} />
      ))}
    </div>
  );
}
