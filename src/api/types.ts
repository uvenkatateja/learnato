export interface Post {
  id: number;
  title: string;
  content: string;
  user_id: string;
  user_name: string;
  votes: number;
  is_answered: boolean;
  created_at: string;
}

export interface Reply {
  id: number;
  post_id: number;
  content: string;
  user_id: string;
  user_name: string;
  created_at: string;
}

export interface PostWithReplies extends Post {
  replies: Reply[];
}

export interface CreatePostDto {
  title: string;
  content: string;
}

export interface CreateReplyDto {
  content: string;
}
