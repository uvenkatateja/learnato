import { Card, CardContent } from '@/components/ui/card';
import type { Reply } from '@/api';

interface ReplyCardProps {
  reply: Reply;
}

export function ReplyCard({ reply }: ReplyCardProps) {
  return (
    <Card className="border-l-4 border-l-primary/30">
      <CardContent className="p-4">
        <p className="text-sm leading-relaxed">{reply.content}</p>
        <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
          <span className="font-medium">{reply.user_name}</span>
          <span>•</span>
          <span>{new Date(reply.created_at).toLocaleDateString()}</span>
        </div>
      </CardContent>
    </Card>
  );
}
