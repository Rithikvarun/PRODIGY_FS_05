
export interface User {
  id: string;
  name: string;
  username: string;
  avatar: string;
  bio: string;
  coverImage: string;
  followers: string[]; // User IDs
  following: string[]; // User IDs
}

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  timestamp: number;
}

export interface Post {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  mediaUrl?: string;
  mediaType?: 'image' | 'video';
  tags: string[];
  likes: string[]; // User IDs
  comments: Comment[];
  timestamp: number;
}

export interface Notification {
  id: string;
  userId: string;
  fromId: string;
  fromName: string;
  fromAvatar: string;
  type: 'like' | 'comment' | 'follow';
  targetId?: string; // Post ID or User ID
  read: boolean;
  timestamp: number;
}

export type AppView = 'feed' | 'profile' | 'notifications' | 'explore';
