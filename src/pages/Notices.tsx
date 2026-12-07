import React, { useState } from 'react';
import { NoticeRecord } from '../types';
import { Calendar, Search, Bell, CheckCircle2 } from 'lucide-react';

interface NoticesProps {
  notices: NoticeRecord[];
}

export const Notices: React.FC<NoticesProps> = ({ notices }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const filteredNotices = notices.filter(n => {
    const matchesSearch = n.title.toLowerCase().includes(searchTerm.toLowerCase()) || n.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || n.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const categories = ['All', 'Sports', 'Fees', 'Academics', 'General'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <h1 className="text-xs font-bold text-amber-400 tracking-wider uppercase">Official Circulars</h1>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Notices & Announcements</h2>
        <p className="text-sm text-slate-300">
          Stay updated with official school broadcasts, exam schedules, fee reminders, and event circulars.
        </p>
      </div>

      {/* Filters & Search */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search circulars..."
            className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-10 pr-4 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
          />
        </div>

        <div className="flex flex-wrap gap-2 w-full sm:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                categoryFilter === cat
                  ? 'bg-amber-500 text-slate-950 font-bold shadow'
                  : 'bg-slate-950 text-slate-300 border border-slate-800 hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Notices List */}
      <div className="space-y-6">
        {filteredNotices.map((n) => (
          <div key={n.id} className="bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-4 hover:border-slate-700 transition-all">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-amber-500/15 text-amber-400 text-xs font-bold uppercase">{n.category}</span>
                <span className="text-xs text-slate-400">Target: <strong className="text-white">{n.audience}</strong></span>
              </div>
              <span className="text-xs text-slate-400 flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-amber-400" /> {n.date}</span>
            </div>

            <h3 className="text-xl font-bold text-white">{n.title}</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{n.content}</p>

            <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-400 gap-2">
              <span>Author: <strong className="text-white">{n.author}</strong></span>
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1 text-emerald-400 font-semibold"><CheckCircle2 className="w-4 h-4" /> WhatsApp Broadcasted</span>
                <span className="flex items-center gap-1 text-emerald-400 font-semibold"><CheckCircle2 className="w-4 h-4" /> Email Sent</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
