
import React, { useState, useEffect } from 'react';
import { Post, User, Notification, AppView } from './types';
import { CURRENT_USER, INITIAL_POSTS } from './constants';
import Navbar from './components/Navbar';
import Feed from './components/Feed';
import Sidebar from './components/Sidebar';
import Profile from './components/Profile';
import Notifications from './components/Notifications';
import CreatePost from './components/CreatePost';
import Auth from './components/Auth';

const App: React.FC = () => {
  // Authentication State
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('nexus_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [posts, setPosts] = useState<Post[]>(() => {
    const saved = localStorage.getItem('nexus_posts');
    return saved ? JSON.parse(saved) : INITIAL_POSTS;
  });

  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const saved = localStorage.getItem('nexus_notifications');
    return saved ? JSON.parse(saved) : [];
  });

  const [activeView, setActiveView] = useState<AppView>('feed');

  // Persistence
  useEffect(() => {
    localStorage.setItem('nexus_posts', JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem('nexus_notifications', JSON.stringify(notifications));
  }, [notifications]);

  const handleLogin = () => {
    setUser(CURRENT_USER);
    localStorage.setItem('nexus_user', JSON.stringify(CURRENT_USER));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('nexus_user');
    setActiveView('feed');
  };

  const handleAddPost = (newPost: Post) => {
    setPosts([newPost, ...posts]);
  };

  const handleLikePost = (postId: string) => {
    if (!user) return;
    setPosts(prevPosts => prevPosts.map(post => {
      if (post.id === postId) {
        const hasLiked = post.likes.includes(user.id);
        const newLikes = hasLiked 
          ? post.likes.filter(id => id !== user.id)
          : [...post.likes, user.id];
        
        if (!hasLiked && post.authorId !== user.id) {
          const newNotif: Notification = {
            id: Math.random().toString(36).substr(2, 9),
            userId: post.authorId,
            fromId: user.id,
            fromName: user.name,
            fromAvatar: user.avatar,
            type: 'like',
            targetId: postId,
            read: false,
            timestamp: Date.now()
          };
          setNotifications(prev => [newNotif, ...prev]);
        }
        
        return { ...post, likes: newLikes };
      }
      return post;
    }));
  };

  const handleAddComment = (postId: string, content: string) => {
    if (!user) return;
    setPosts(prevPosts => prevPosts.map(post => {
      if (post.id === postId) {
        const newComment = {
          id: Math.random().toString(36).substr(2, 9),
          userId: user.id,
          userName: user.name,
          userAvatar: user.avatar,
          content,
          timestamp: Date.now()
        };
        
        if (post.authorId !== user.id) {
          const newNotif: Notification = {
            id: Math.random().toString(36).substr(2, 9),
            userId: post.authorId,
            fromId: user.id,
            fromName: user.name,
            fromAvatar: user.avatar,
            type: 'comment',
            targetId: postId,
            read: false,
            timestamp: Date.now()
          };
          setNotifications(prev => [newNotif, ...prev]);
        }

        return { ...post, comments: [...post.comments, newComment] };
      }
      return post;
    }));
  };

  if (!user) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar 
        activeView={activeView} 
        onViewChange={setActiveView} 
        notificationCount={notifications.filter(n => !n.read).length} 
        onLogout={handleLogout}
        user={user}
      />
      
      <main className="flex-grow max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-6 p-4 md:p-6 lg:px-8 mt-16">
        {/* Left Sidebar */}
        <div className="hidden lg:block lg:col-span-3">
          <div className="sticky top-24">
             <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mb-6">
                <div className="h-20 bg-gradient-to-r from-blue-600 to-indigo-600"></div>
                <div className="px-4 pb-6 -mt-10 text-center">
                  <img src={user.avatar} className="w-20 h-20 rounded-full border-4 border-white mx-auto mb-2 object-cover" alt="Profile" />
                  <h3 className="font-bold text-lg text-slate-800">{user.name}</h3>
                  <p className="text-sm text-slate-500 mb-4">@{user.username}</p>
                  <div className="flex justify-center gap-6 border-t border-slate-100 pt-4">
                    <div>
                      <div className="font-bold text-slate-800">{user.following.length}</div>
                      <div className="text-xs text-slate-500">Following</div>
                    </div>
                    <div>
                      <div className="font-bold text-slate-800">{user.followers.length}</div>
                      <div className="text-xs text-slate-500">Followers</div>
                    </div>
                  </div>
                </div>
             </div>
             
             <nav className="space-y-1">
               <button onClick={() => setActiveView('feed')} className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-colors ${activeView === 'feed' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}>
                 <svg className="w-5 h-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
                 Home
               </button>
               <button onClick={() => setActiveView('explore')} className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-colors ${activeView === 'explore' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}>
                 <svg className="w-5 h-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 20l4-4m0 0l4 4m-4-4v12M3 3l18 18" /></svg>
                 Explore
               </button>
               <button onClick={() => setActiveView('notifications')} className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-colors ${activeView === 'notifications' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}>
                 <svg className="w-5 h-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
                 Notifications
               </button>
               <button onClick={() => setActiveView('profile')} className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-colors ${activeView === 'profile' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}>
                 <svg className="w-5 h-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                 Profile
               </button>
             </nav>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="col-span-1 md:col-span-8 lg:col-span-6 space-y-6">
          {activeView === 'feed' && (
            <>
              <CreatePost onAddPost={handleAddPost} user={user} />
              <Feed posts={posts} onLike={handleLikePost} onComment={handleAddComment} currentUser={user} />
            </>
          )}
          {activeView === 'profile' && <Profile posts={posts.filter(p => p.authorId === user.id)} user={user} />}
          {activeView === 'notifications' && <Notifications notifications={notifications} />}
          {activeView === 'explore' && <div className="p-12 text-center text-slate-400">Exploring trending content...</div>}
        </div>

        {/* Right Sidebar */}
        <div className="hidden md:block md:col-span-4 lg:col-span-3 space-y-6">
          <Sidebar />
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around p-3 z-50">
          <button onClick={() => setActiveView('feed')} className={`p-2 ${activeView === 'feed' ? 'text-blue-600' : 'text-slate-400'}`}>
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
          </button>
          <button onClick={() => setActiveView('explore')} className={`p-2 ${activeView === 'explore' ? 'text-blue-600' : 'text-slate-400'}`}>
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          </button>
          <button onClick={() => setActiveView('notifications')} className={`p-2 relative ${activeView === 'notifications' ? 'text-blue-600' : 'text-slate-400'}`}>
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
            {notifications.filter(n => !n.read).length > 0 && <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>}
          </button>
          <button onClick={() => setActiveView('profile')} className={`p-2 ${activeView === 'profile' ? 'text-blue-600' : 'text-slate-400'}`}>
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
          </button>
      </div>
    </div>
  );
};

export default App;
