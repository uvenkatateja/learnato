import { Link } from 'react-router-dom';
import { Plus, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { usePosts, useUpvotePost } from '@/hooks/useApi';
import { useSocket } from '@/hooks/useSocket';
import { PostList } from '../components';
import { useState } from 'react';

export default function HomePage() {
  const { data: posts, isLoading } = usePosts();
  const upvote = useUpvotePost();
  const [searchQuery, setSearchQuery] = useState('');
  
  // Enable real-time updates
  useSocket();

  const handleUpvote = (id: number) => {
    upvote.mutate(id);
  };

  const filteredPosts = posts?.filter(post =>
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 py-6 sm:py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 sm:mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold">Discussion Forum</h1>
            <p className="text-sm text-muted-foreground mt-1">
              {posts?.length || 0} discussions
            </p>
          </div>
          <Button asChild className="w-full sm:w-auto">
            <Link to="/create">
              <Plus className="h-4 w-4 mr-2" />
              New Post
            </Link>
          </Button>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search discussions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Posts List */}
        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent"></div>
            <p className="mt-4 text-muted-foreground">Loading discussions...</p>
          </div>
        ) : (
          <PostList posts={filteredPosts || []} onUpvote={handleUpvote} />
        )}
      </div>
    </div>
  );
}
