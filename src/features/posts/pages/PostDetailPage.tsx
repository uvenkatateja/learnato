import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowBigUp, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { usePost, useUpvotePost, useReplyToPost, useMarkAnswered } from '@/hooks/useApi';
import { useSocket } from '@/hooks/useSocket';
import { usePostSocket } from '@/hooks/usePostSocket';
import { ReplyForm, ReplyList } from '@/features/replies/components';
import { AISuggestions } from '@/features/ai/components/AISuggestions';
import { AISummary } from '@/features/ai/components/AISummary';

export default function PostDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: post, isLoading } = usePost(id!);
  const upvote = useUpvotePost();
  const reply = useReplyToPost();
  const markAnswered = useMarkAnswered();
  
  // Enable real-time updates
  useSocket();
  usePostSocket(id!);

  const handleReply = (content: string) => {
    reply.mutate({ id: id!, data: { content } });
  };

  const handleMarkAnswered = () => {
    markAnswered.mutate(id!);
  };

  if (isLoading) return <div className="text-center py-12">Loading...</div>;
  if (!post) return <div className="text-center py-12">Post not found</div>;

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 py-6 sm:py-8 max-w-7xl mx-auto">
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Card>
          <CardContent className="p-6">
            <div className="flex gap-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => upvote.mutate(post.id)}
                className="flex flex-col h-auto py-3 px-4 gap-1"
              >
                <ArrowBigUp className="h-6 w-6" />
                <span className="font-semibold">{post.votes}</span>
              </Button>

              <div className="flex-1 min-w-0">
                <div className="flex items-start gap-2 flex-wrap mb-3">
                  <h1 className="text-2xl font-bold flex-1">{post.title}</h1>
                  {post.is_answered && (
                    <Badge variant="secondary" className="text-green-600">
                      ✓ Answered
                    </Badge>
                  )}
                  {!post.is_answered && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleMarkAnswered}
                      disabled={markAnswered.isPending}
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Mark as Answered
                    </Button>
                  )}
                </div>
                <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                  {post.content}
                </p>
                <div className="mt-4 text-sm text-muted-foreground">
                  Posted by <span className="font-medium">{post.user_name}</span>
                </div>
              </div>
            </div>

            <Separator className="my-6" />

            <div>
              <CardTitle className="text-lg mb-4">
                {post.replies?.length || 0} {post.replies?.length === 1 ? 'Reply' : 'Replies'}
              </CardTitle>
              <ReplyList replies={post.replies || []} />
              <div className="mt-6">
                <h3 className="text-sm font-medium mb-3">Add your reply</h3>
                <ReplyForm onSubmit={handleReply} isLoading={reply.isPending} />
              </div>
            </div>
          </CardContent>
        </Card>
          </div>

          {/* AI Sidebar */}
          <div className="space-y-6">
            <AISuggestions postId={id!} />
            {post.replies && post.replies.length > 0 && (
              <AISummary postId={id!} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
