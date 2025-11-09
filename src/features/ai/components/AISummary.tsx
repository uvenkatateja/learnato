import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, Loader2 } from 'lucide-react';

interface AISummaryProps {
  postId: string;
}

export function AISummary({ postId }: AISummaryProps) {
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchSummary = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/ai/posts/${postId}/summary`);
      const data = await response.json();
      setSummary(data.summary || '');
    } catch (error) {
      console.error('Failed to fetch summary:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <FileText className="h-5 w-5 text-primary" />
          AI Summary
        </CardTitle>
      </CardHeader>
      <CardContent>
        {!summary && !loading && (
          <Button onClick={fetchSummary} variant="outline" className="w-full">
            <FileText className="h-4 w-4 mr-2" />
            Summarize Discussion
          </Button>
        )}

        {loading && (
          <div className="flex items-center justify-center py-4">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
          </div>
        )}

        {summary && (
          <div className="prose prose-sm max-w-none">
            <p className="text-sm leading-relaxed">{summary}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
