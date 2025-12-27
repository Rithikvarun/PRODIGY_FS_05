
import React from 'react';
import { User, Post } from '../types';
import PostCard from './PostCard';

interface ProfileProps {
  posts: Post[];
  user: User;
}

const Profile: React.FC<ProfileProps> = ({ posts, user }) => {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="h-48 relative">
          <img src={user.coverImage} className="w-full h-full object-cover" alt="Cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
        </div>
        
        <div className="px-6 pb-6 relative">
          <div className="flex justify-between items-end -mt-12 mb-4">
            <img src={user.avatar} className="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover bg-white" alt="Avatar" />
            <button className="px-6 py-2 border border-slate-200 rounded-full text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors mb-2">
              Edit profile
            </button>
          </div>
          
          <div className="mb-4">
            <h2 className="text-2xl font-bold text-slate-900">{user.name}</h2>
            <p className="text-slate-500">@{user.username}</p>
          </div>
          
          <p className="text-slate-700 text-sm mb-6 max-w-lg leading-relaxed">
            {user.bio}
          </p>
          
          <div className="flex gap-6 items-center text-sm">
            <div className="flex items-center gap-1">
              <span className="font-bold text-slate-900">{user.following.length}</span>
              <span className="text-slate-500">Following</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="font-bold text-slate-900">{user.followers.length}</span>
              <span className="text-slate-500">Followers</span>
            </div>
            <div className="flex items-center gap-1 ml-auto text-slate-400">
               <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
               <span>Joined June 2021</span>
            </div>
          </div>
        </div>

        <div className="flex border-t border-slate-100">
          <button className="flex-1 py-4 text-sm font-bold text-slate-900 border-b-2 border-blue-600">Posts</button>
          <button className="flex-1 py-4 text-sm font-bold text-slate-500 hover:text-slate-700">Media</button>
          <button className="flex-1 py-4 text-sm font-bold text-slate-500 hover:text-slate-700">Likes</button>
        </div>
      </div>

      <div className="space-y-6">
        {posts.map(post => (
          <PostCard 
            key={post.id} 
            post={post} 
            onLike={() => {}} 
            onComment={() => {}} 
            currentUser={user}
          />
        ))}
        {posts.length === 0 && (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-300">
            <p className="text-slate-400">You haven't posted anything yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
