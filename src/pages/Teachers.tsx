import React from 'react';
import { Teacher } from '../types';
import { Mail, Phone, Award } from 'lucide-react';

interface TeachersProps {
  teachers: Teacher[];
}

export const Teachers: React.FC<TeachersProps> = ({ teachers }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <h1 className="text-xs font-bold text-amber-400 tracking-wider uppercase">Our Faculty</h1>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Distinguished Educators & Mentors</h2>
        <p className="text-sm text-slate-300">
          Our teachers combine decades of pedagogical experience with passionate mentorship, guiding every student toward excellence.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {teachers.map((t) => (
          <div key={t.id} className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-4 hover:border-amber-500/40 transition-all flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 mx-auto flex items-center justify-center text-slate-950 font-bold text-2xl shadow-lg">
                {t.name.split(' ').pop()?.[0] || 'T'}
              </div>
              <div className="text-center">
                <h3 className="text-lg font-bold text-white">{t.name}</h3>
                <p className="text-xs text-amber-400 font-semibold">{t.subject}</p>
                <p className="text-[11px] text-slate-400 mt-1">{t.qualification}</p>
              </div>
              <div className="bg-slate-950 border border-slate-800 p-3 rounded-xl text-xs space-y-1.5">
                <div className="flex justify-between text-slate-400">
                  <span>Assigned Class:</span>
                  <strong className="text-white">{t.classAssigned}</strong>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Employee ID:</span>
                  <strong className="text-white">{t.empId}</strong>
                </div>
              </div>
            </div>
            <div className="pt-4 border-t border-slate-800 flex justify-center gap-4 text-xs text-slate-400">
              <span className="flex items-center gap-1 hover:text-amber-400 cursor-pointer"><Mail className="w-3.5 h-3.5" /> Email</span>
              <span className="flex items-center gap-1 hover:text-amber-400 cursor-pointer"><Phone className="w-3.5 h-3.5" /> Call</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
