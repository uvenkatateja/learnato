const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const ApiEndpoints = {
  // Health
  health: `${API_BASE}/health`,
  
  // Posts
  posts: `${API_BASE}/api/posts`,
  postById: (id: number | string) => `${API_BASE}/api/posts/${id}`,
  upvotePost: (id: number | string) => `${API_BASE}/api/posts/${id}/upvote`,
  replyToPost: (id: number | string) => `${API_BASE}/api/posts/${id}/reply`,
  markAnswered: (id: number | string) => `${API_BASE}/api/posts/${id}/answered`,
} as const;
