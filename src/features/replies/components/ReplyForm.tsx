import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

interface ReplyFormProps {
  onSubmit: (content: string) => void;
  isLoading?: boolean;
}

export function ReplyForm({ onSubmit, isLoading }: ReplyFormProps) {
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (content.trim()) {
      onSubmit(content);
      setContent('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <Textarea
        placeholder="Write your reply..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="min-h-24"
        required
      />
      <Button type="submit" disabled={isLoading} size="sm">
        {isLoading ? 'Posting...' : 'Add Reply'}
      </Button>
    </form>
  );
}
