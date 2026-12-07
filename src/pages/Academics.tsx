import React from 'react';
import { SchoolSettings } from '../types';
import { BookOpen, Award, CheckCircle2, FileText, Download } from 'lucide-react';

interface AcademicsProps {
  settings: SchoolSettings;
}

export const Academics: React.FC<AcademicsProps> = ({ settings }) => {
  const classesList = [
    { level: "Primary Section (Classes I - V)", subjects: "English, Hindi, Mathematics, Environmental Studies, Computer Science, Arts & Crafts, Music." },
    { level: "Middle Section (Classes VI - VIII)", subjects: "English, Hindi, Sanskrit / French, Mathematics, General Science, Social Science, Computer Coding." },
    { level: "Secondary Section (Classes IX - X)", subjects: "English Language & Lit, Hindi / Sanskrit, Mathematics, Science (Physics, Chem, Bio), Social Science, IT." },
    { level: "Senior Secondary (Classes XI - XII)", subjects: "Science Stream (PCM/PCB), Commerce Stream (Accounts, Business, Economics), Humanities Stream." }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <h1 className="text-xs font-bold text-amber-400 tracking-wider uppercase">Academic Excellence</h1>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Curriculum & Educational Streams</h2>
        <p className="text-sm text-slate-300">
          Our curriculum is designed in alignment with national standards while incorporating inquiry-based learning, critical thinking, and digital competence.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {classesList.map((item, idx) => (
          <div key={idx} className="bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-4 hover:border-amber-500/40 transition-all">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 font-bold flex items-center justify-center text-lg">
              0{idx + 1}
            </div>
            <h3 className="text-xl font-bold text-white">{item.level}</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{item.subjects}</p>
            <div className="pt-2 flex items-center gap-2 text-xs text-amber-400 font-semibold">
              <CheckCircle2 className="w-4 h-4" /> Comprehensive Continuous Assessment
            </div>
          </div>
        ))}
      </div>

      {/* Assessment System */}
      <div className="bg-slate-900 border border-slate-800 p-10 rounded-3xl space-y-6">
        <h3 className="text-2xl font-bold text-white">Automated Result & Evaluation System</h3>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          {settings.schoolName} utilizes an advanced online result and report card generation system. Teachers input subject marks securely through role-based authentication, and parents or students can view and download verified report cards instantly using secure roll numbers and date of birth authentication.
        </p>
        <div className="flex flex-wrap gap-4 pt-2">
          <div className="bg-slate-950 border border-slate-800 px-4 py-3 rounded-xl text-xs text-slate-300">
            <strong className="text-amber-400 block mb-1">Grading Scale</strong>
            A+ (90%+), A (80-89%), B+ (70-79%), B (60-69%), C (33-59%)
          </div>
          <div className="bg-slate-950 border border-slate-800 px-4 py-3 rounded-xl text-xs text-slate-300">
            <strong className="text-amber-400 block mb-1">Attendance Policy</strong>
            Minimum 75% attendance mandatory for term examinations.
          </div>
        </div>
      </div>
    </div>
  );
};
