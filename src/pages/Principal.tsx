import React from 'react';
import { SchoolSettings } from '../types';
import { Quote, Award, BookOpen, CheckCircle } from 'lucide-react';

interface PrincipalProps {
  settings: SchoolSettings;
}

export const Principal: React.FC<PrincipalProps> = ({ settings }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <h1 className="text-xs font-bold text-amber-400 tracking-wider uppercase">Leadership Desk</h1>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Principal's Message</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-6 text-center">
          <div className="w-48 h-48 mx-auto rounded-2xl overflow-hidden border-2 border-amber-500/50 shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1544717305-2782549b5136?w=400"
              alt="Principal"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">{settings.principalName}</h3>
            <p className="text-xs text-amber-400 font-semibold">Principal, {settings.schoolName}</p>
            <p className="text-[11px] text-slate-400 mt-1">Ph.D. in Education, Delhi University</p>
          </div>
          <div className="pt-4 border-t border-slate-800 text-left space-y-2 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-amber-400" /> 25+ Years in Educational Leadership
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-amber-400" /> National Awardee for Innovation
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-amber-400" /> Author of 3 Pedagogy Journals
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-8 sm:p-12 rounded-3xl space-y-6 relative">
          <Quote className="absolute top-8 right-8 w-16 h-16 text-amber-500/10" />
          <h3 className="text-2xl font-bold text-white tracking-tight">Dear Parents, Students, and Well-Wishers,</h3>
          <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
            <p>{settings.principalMessage}</p>
            <p>
              At DiziMedia School, we believe that education is a sacred partnership between the school, the parents, and the student. Our automated school management systems ensure transparent communication, real-time attendance tracking, seamless fee transactions, and prompt feedback on academic progress.
            </p>
            <p>
              We encourage our students to question fearlessly, experiment creatively, and lead compassionately. Whether in academics, robotics, sports, or the arts, our faculty stands ready to guide every child toward their highest potential.
            </p>
            <p className="pt-4 font-semibold text-white">
              Warm regards,<br />
              <span className="text-amber-400">{settings.principalName}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
