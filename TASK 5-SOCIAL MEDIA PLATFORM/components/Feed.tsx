
import React from 'react';
import { Post, User } from '../types';
import PostCard from './PostCard';

interface FeedProps {
  posts: Post[];
  onLike: (postId: string) => void;
  onComment: (postId: string, content: string) => void;
  currentUser: User;
}

const Feed: React.FC<FeedProps> = ({ posts, onLike, onComment, currentUser }) => {
  return (
    <div className="space-y-6">
      {posts.map(post => (
        <PostCard 
          key={post.id} 
          post={post} 
          onLike={() => onLike(post.id)} 
          onComment={(content) => onComment(post.id, content)} 
          currentUser={currentUser}
        />
      ))}
      
      {posts.length === 0 && (
        <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-300">
          <p className="text-slate-400">No posts yet. Start the conversation!</p>
        </div>
      )}
    </div>
  );
};

export default Feed;
