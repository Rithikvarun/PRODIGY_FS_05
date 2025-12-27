
import React, { useState, useRef } from 'react';
import { Post, User } from '../types';
import { generatePostCaption, suggestTags } from '../services/geminiService';

interface CreatePostProps {
  onAddPost: (post: Post) => void;
  user: User;
}

const CreatePost: React.FC<CreatePostProps> = ({ onAddPost, user }) => {
  const [content, setContent] = useState('');
  const [mediaUrl, setMediaUrl] = useState<string | null>(null);
  const [tags, setTags] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setMediaUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSuggestCaption = async () => {
    if (!content && !mediaUrl) return;
    setIsGenerating(true);
    const result = await generatePostCaption(content || "a cool post");
    if (result) setContent(result);
    setIsGenerating(false);
  };

  const handleSuggestTags = async () => {
    if (!content) return;
    setIsGenerating(true);
    const suggested = await suggestTags(content);
    setTags(suggested);
    setIsGenerating(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() && !mediaUrl) return;

    const newPost: Post = {
      id: Math.random().toString(36).substr(2, 9),
      authorId: user.id,
      authorName: user.name,
      authorAvatar: user.avatar,
      content,
      mediaUrl: mediaUrl || undefined,
      mediaType: mediaUrl ? 'image' : undefined,
      tags,
      likes: [],
      comments: [],
      timestamp: Date.now()
    };

    onAddPost(newPost);
    setContent('');
    setMediaUrl(null);
    setTags([]);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-4 flex gap-4">
        <img src={user.avatar} className="w-10 h-10 rounded-full object-cover mt-1" alt="Me" />
        <div className="flex-grow">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's on your mind?"
            className="w-full bg-slate-50 border-none rounded-xl p-3 text-sm focus:ring-2 focus:ring-blue-500/20 resize-none min-h-[100px]"
          />
          
          {mediaUrl && (
            <div className="relative mt-3 rounded-xl overflow-hidden border border-slate-200 aspect-video group">
              <img src={mediaUrl} className="w-full h-full object-cover" alt="Preview" />
              <button 
                onClick={() => setMediaUrl(null)}
                className="absolute top-2 right-2 p-1 bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
          )}

          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {tags.map(tag => (
                <span key={tag} className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded-md text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                  #{tag}
                  <button onClick={() => setTags(tags.filter(t => t !== tag))} className="hover:text-blue-800">&times;</button>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="px-4 py-3 bg-slate-50 flex items-center justify-between border-t border-slate-100">
        <div className="flex items-center gap-1">
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="p-2 text-slate-500 hover:text-blue-600 hover:bg-white rounded-xl transition-all"
            title="Upload Media"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
          </button>
          <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/*" />
          
          <button 
            onClick={handleSuggestCaption}
            disabled={isGenerating}
            className={`p-2 rounded-xl transition-all ${isGenerating ? 'text-slate-300' : 'text-purple-500 hover:text-purple-600 hover:bg-white'}`}
            title="AI Suggest Caption"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          </button>
          
          <button 
            onClick={handleSuggestTags}
            disabled={isGenerating || !content}
            className={`p-2 rounded-xl transition-all ${isGenerating || !content ? 'text-slate-300' : 'text-amber-500 hover:text-amber-600 hover:bg-white'}`}
            title="AI Suggest Tags"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" /></svg>
          </button>
        </div>

        <button 
          onClick={handleSubmit}
          disabled={(!content.trim() && !mediaUrl) || isGenerating}
          className="px-6 py-2 bg-blue-600 text-white text-sm font-bold rounded-xl shadow-lg shadow-blue-100 hover:bg-blue-700 disabled:opacity-50 transition-all active:scale-95"
        >
          {isGenerating ? 'Processing...' : 'Post'}
        </button>
      </div>
    </div>
  );
};

export default CreatePost;
