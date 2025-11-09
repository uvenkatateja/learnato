import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useCreatePost } from '@/hooks/useApi';
import { CreatePostForm } from '../components';

export default function CreatePostPage() {
  const navigate = useNavigate();
  const createPost = useCreatePost();

  const handleSubmit = (data: { title: string; content: string }) => {
    createPost.mutate(data, {
      onSuccess: () => navigate('/home'),
    });
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 py-6 sm:py-8 max-w-5xl mx-auto">
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>

        <Card>
          <CardHeader>
            <CardTitle>Create New Discussion</CardTitle>
            <CardDescription>
              Ask a question or start a discussion with the community
            </CardDescription>
          </CardHeader>
          <CardContent>
            <CreatePostForm onSubmit={handleSubmit} isLoading={createPost.isPending} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
