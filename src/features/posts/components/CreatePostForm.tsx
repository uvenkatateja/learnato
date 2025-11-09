import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import type { CreatePostDto } from '@/api';

interface CreatePostFormProps {
  onSubmit: (data: CreatePostDto) => void;
  isLoading?: boolean;
}

export function CreatePostForm({ onSubmit, isLoading }: CreatePostFormProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() && content.trim()) {
      onSubmit({ title, content });
      setTitle('');
      setContent('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <label className="text-sm font-medium">Title</label>
        <Input
          type="text"
          placeholder="What's your question?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={255}
          required
        />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium">Description</label>
        <Textarea
          placeholder="Provide more details about your question..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="min-h-32"
          maxLength={5000}
          required
        />
      </div>
      <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
        {isLoading ? 'Posting...' : 'Post Question'}
      </Button>
    </form>
  );
}
