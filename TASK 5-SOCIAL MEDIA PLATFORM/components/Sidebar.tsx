
import React from 'react';
import { TRENDING_TAGS, SUGGESTED_FOLLOWS } from '../constants';

const Sidebar: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Search - For desktop sidebar */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200">
        <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
          <svg className="w-4 h-4 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
          Trending Topics
        </h3>
        <div className="space-y-3">
          {TRENDING_TAGS.map((tag, idx) => (
            <div key={tag} className="flex items-center justify-between group cursor-pointer">
               <div>
                 <p className="text-xs text-slate-400">Trending in Tech</p>
                 <p className="text-sm font-semibold text-slate-700 group-hover:text-blue-600 transition-colors">#{tag}</p>
                 <p className="text-[10px] text-slate-400">{(idx + 1) * 1.2}k posts</p>
               </div>
               <button className="p-1.5 opacity-0 group-hover:opacity-100 bg-slate-50 rounded-lg transition-all text-slate-400 hover:text-slate-600">
                 <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" /></svg>
               </button>
            </div>
          ))}
        </div>
        <button className="w-full mt-4 py-2 text-xs font-semibold text-blue-600 hover:bg-blue-50 rounded-xl transition-colors">Show more</button>
      </div>

      {/* Suggested Follows */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200">
        <h3 className="font-bold text-slate-800 mb-4">Who to follow</h3>
        <div className="space-y-4">
          {SUGGESTED_FOLLOWS.map(user => (
            <div key={user.id} className="flex items-center gap-3">
              <img src={user.avatar} className="w-9 h-9 rounded-full object-cover" alt={user.name} />
              <div className="flex-grow min-w-0">
                <p className="text-sm font-semibold text-slate-800 truncate">{user.name}</p>
                <p className="text-xs text-slate-500 truncate">@{user.username}</p>
              </div>
              <button className="px-3 py-1 bg-slate-900 text-white text-[11px] font-bold rounded-full hover:bg-slate-800 transition-colors">Follow</button>
            </div>
          ))}
        </div>
        <button className="w-full mt-4 py-2 text-xs font-semibold text-blue-600 hover:bg-blue-50 rounded-xl transition-colors">Show more</button>
      </div>

      {/* Footer Links */}
      <div className="px-4 text-[10px] text-slate-400 flex flex-wrap gap-x-3 gap-y-1">
        <span className="hover:underline cursor-pointer">Terms of Service</span>
        <span className="hover:underline cursor-pointer">Privacy Policy</span>
        <span className="hover:underline cursor-pointer">Cookie Policy</span>
        <span className="hover:underline cursor-pointer">Accessibility</span>
        <span className="hover:underline cursor-pointer">Ads Info</span>
        <span>&copy; 2024 Nexus Platform</span>
      </div>
    </div>
  );
};

export default Sidebar;
