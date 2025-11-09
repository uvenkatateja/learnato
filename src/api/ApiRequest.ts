import { ApiEndpoints } from './ApiEndpoints';
import type { Post, PostWithReplies, Reply, CreatePostDto, CreateReplyDto } from './types';

class ApiRequest {
  private async request<T>(url: string, options?: RequestInit): Promise<T> {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: response.statusText }));
      throw new Error(error.error || 'Request failed');
    }

    return response.json();
  }

  // Health check
  async checkHealth() {
    return this.request<{ status: string }>(ApiEndpoints.health);
  }

  // Get all posts
  async getPosts() {
    return this.request<Post[]>(ApiEndpoints.posts);
  }

  // Get single post with replies
  async getPostById(id: number | string) {
    return this.request<PostWithReplies>(ApiEndpoints.postById(id));
  }

  // Create new post
  async createPost(data: CreatePostDto) {
    return this.request<Post>(ApiEndpoints.posts, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // Upvote post (toggle)
  async upvotePost(id: number | string) {
    return this.request<Post & { hasVoted: boolean }>(ApiEndpoints.upvotePost(id), {
      method: 'POST',
    });
  }

  // Check if user has voted
  async checkVoteStatus(id: number | string) {
    return this.request<{ hasVoted: boolean }>(`${ApiEndpoints.postById(id)}/vote-status`);
  }

  // Add reply to post
  async replyToPost(id: number | string, data: CreateReplyDto) {
    return this.request<Reply>(ApiEndpoints.replyToPost(id), {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // Mark post as answered
  async markPostAnswered(id: number | string) {
    return this.request<Post>(ApiEndpoints.markAnswered(id), {
      method: 'PATCH',
    });
  }
}

export const api = new ApiRequest();
