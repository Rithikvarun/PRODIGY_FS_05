
import React, { useState } from 'react';
import { Post, User } from '../types';

interface PostCardProps {
  post: Post;
  onLike: () => void;
  onComment: (content: string) => void;
  currentUser: User;
}

const PostCard: React.FC<PostCardProps> = ({ post, onLike, onComment, currentUser }) => {
  const [commentText, setCommentText] = useState('');
  const [showComments, setShowComments] = useState(false);
  const isLiked = post.likes.includes(currentUser.id);

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onComment(commentText);
    setCommentText('');
  };

  const formatTime = (ts: number) => {
    const diff = Date.now() - ts;
    if (diff < 60000) return 'Just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
    return new Date(ts).toLocaleDateString();
  };

  return (
    <article className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden transition-all hover:shadow-md">
      {/* Post Header */}
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={post.authorAvatar} alt={post.authorName} className="w-10 h-10 rounded-full border border-slate-100 object-cover" />
          <div>
            <h4 className="font-semibold text-slate-800 text-sm">{post.authorName}</h4>
            <p className="text-xs text-slate-500">{formatTime(post.timestamp)}</p>
          </div>
        </div>
        <button className="text-slate-400 hover:text-slate-600 p-1">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" /></svg>
        </button>
      </div>

      {/* Post Content */}
      <div className="px-4 pb-3">
        <p className="text-slate-700 whitespace-pre-wrap text-[15px] leading-relaxed mb-3">
          {post.content}
        </p>
        <div className="flex flex-wrap gap-2 mb-1">
          {post.tags.map(tag => (
            <span key={tag} className="text-blue-600 text-xs font-medium hover:underline cursor-pointer">#{tag}</span>
          ))}
        </div>
      </div>

      {/* Media */}
      {post.mediaUrl && (
        <div className="relative aspect-video w-full bg-slate-100 border-y border-slate-100">
          <img src={post.mediaUrl} alt="Post content" className="absolute inset-0 w-full h-full object-cover" />
        </div>
      )}

      {/* Stats */}
      <div className="px-4 py-3 flex items-center justify-between border-b border-slate-50">
        <div className="flex items-center -space-x-1">
            {post.likes.slice(0, 3).map((id, i) => (
               <div key={id} className="w-5 h-5 rounded-full bg-slate-200 border border-white flex items-center justify-center text-[8px] overflow-hidden">
                 <img src={`https://picsum.photos/seed/${id}/50`} alt="liker" />
               </div>
            ))}
            {post.likes.length > 0 && (
              <span className="text-[11px] text-slate-500 ml-2">
                {post.likes.length} {post.likes.length === 1 ? 'like' : 'likes'}
              </span>
            )}
        </div>
        <div className="text-[11px] text-slate-500">
          {post.comments.length} {post.comments.length === 1 ? 'comment' : 'comments'}
        </div>
      </div>

      {/* Actions */}
      <div className="px-2 py-1 flex items-center">
        <button 
          onClick={onLike}
          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg transition-colors ${isLiked ? 'text-rose-500 bg-rose-50' : 'text-slate-600 hover:bg-slate-50'}`}
        >
          <svg className={`w-5 h-5 ${isLiked ? 'fill-current' : 'fill-none'}`} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          <span className="text-sm font-medium">Like</span>
        </button>
        <button 
          onClick={() => setShowComments(!showComments)}
          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg transition-colors ${showComments ? 'text-blue-600 bg-blue-50' : 'text-slate-600 hover:bg-slate-50'}`}
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          <span className="text-sm font-medium">Comment</span>
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg transition-colors text-slate-600 hover:bg-slate-50">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
          </svg>
          <span className="text-sm font-medium">Share</span>
        </button>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="bg-slate-50 p-4 space-y-4 border-t border-slate-100">
           <form onSubmit={handleSubmitComment} className="flex gap-2">
             <img src={currentUser.avatar} className="w-8 h-8 rounded-full flex-shrink-0" alt="me" />
             <input 
               value={commentText}
               onChange={(e) => setCommentText(e.target.value)}
               placeholder="Write a comment..." 
               className="flex-grow bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
             />
             <button type="submit" disabled={!commentText.trim()} className="text-blue-600 font-semibold text-sm disabled:opacity-50">Post</button>
           </form>

           <div className="space-y-3">
             {post.comments.map(comment => (
               <div key={comment.id} className="flex gap-3">
                 <img src={comment.userAvatar} className="w-7 h-7 rounded-full flex-shrink-0 mt-0.5" alt={comment.userName} />
                 <div className="flex-grow">
                   <div className="bg-white border border-slate-200 p-2 rounded-xl text-sm shadow-sm inline-block max-w-full">
                     <span className="font-bold text-slate-800 mr-2">{comment.userName}</span>
                     <span className="text-slate-700">{comment.content}</span>
                   </div>
                   <div className="flex gap-4 mt-1 ml-1 text-[10px] font-medium text-slate-500">
                     <span>{formatTime(comment.timestamp)}</span>
                     <button className="hover:text-blue-600 transition-colors">Like</button>
                     <button className="hover:text-blue-600 transition-colors">Reply</button>
                   </div>
                 </div>
               </div>
             ))}
           </div>
        </div>
      )}
    </article>
  );
};

export default PostCard;
