
import React from 'react';
import { Notification } from '../types';

interface NotificationsProps {
  notifications: Notification[];
}

const Notifications: React.FC<NotificationsProps> = ({ notifications }) => {
  const getIcon = (type: Notification['type']) => {
    switch (type) {
      case 'like': return <svg className="w-5 h-5 text-rose-500 fill-current" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>;
      case 'comment': return <svg className="w-5 h-5 text-blue-500 fill-current" viewBox="0 0 24 24"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z"/></svg>;
      case 'follow': return <svg className="w-5 h-5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" /></svg>;
    }
  };

  const getText = (notif: Notification) => {
    switch (notif.type) {
      case 'like': return 'liked your post';
      case 'comment': return 'commented on your post';
      case 'follow': return 'started following you';
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-4 border-b border-slate-100 flex justify-between items-center">
        <h2 className="font-bold text-lg text-slate-800">Notifications</h2>
        <button className="text-sm text-blue-600 font-semibold hover:underline">Mark all as read</button>
      </div>
      
      <div className="divide-y divide-slate-100">
        {notifications.map(notif => (
          <div key={notif.id} className={`p-4 flex gap-4 items-start transition-colors hover:bg-slate-50 ${!notif.read ? 'bg-blue-50/30' : ''}`}>
            <div className="mt-1">{getIcon(notif.type)}</div>
            <div className="flex-grow">
               <div className="flex items-center gap-2 mb-1">
                 <img src={notif.fromAvatar} className="w-8 h-8 rounded-full object-cover" alt={notif.fromName} />
                 <span className="text-sm">
                   <span className="font-bold text-slate-900">{notif.fromName}</span>{' '}
                   <span className="text-slate-600">{getText(notif)}</span>
                 </span>
               </div>
               <p className="text-[10px] text-slate-400">{new Date(notif.timestamp).toLocaleString()}</p>
            </div>
            {!notif.read && <div className="w-2 h-2 rounded-full bg-blue-600 self-center"></div>}
          </div>
        ))}

        {notifications.length === 0 && (
          <div className="p-12 text-center">
             <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
               <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
             </div>
             <p className="text-slate-400">No notifications yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Notifications;
