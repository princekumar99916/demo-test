import React from 'react';
import { SchoolSettings } from '../types';
import { ShieldCheck, Target, Eye, Award, CheckCircle2 } from 'lucide-react';

interface AboutProps {
  settings: SchoolSettings;
}

export const About: React.FC<AboutProps> = ({ settings }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h1 className="text-xs font-bold text-amber-400 tracking-wider uppercase">About {settings.schoolName}</h1>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Nurturing Character, Fostering Innovation</h2>
        <p className="text-sm text-slate-300 leading-relaxed">
          Established with a vision to provide transformative education, {settings.schoolName} has emerged as a beacon of excellence in academic rigor, moral integrity, and technological prowess.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl space-y-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Our Mission</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              To empower every student with critical thinking skills, ethical grounding, emotional intelligence, and technological adaptability required to excel in a rapidly evolving global society.
            </p>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl space-y-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Our Vision</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              To be a premier educational institution recognized globally for holistic student development, cutting-edge research-based pedagogy, and unwavering commitment to societal betterment.
            </p>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-3xl overflow-hidden border border-slate-700 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800"
              alt="School Campus Building"
              className="w-full h-[500px] object-cover"
            />
          </div>
        </div>
      </div>

      {/* Core Values */}
      <div className="bg-slate-900 border border-slate-800 p-10 rounded-3xl space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h3 className="text-2xl font-bold text-white">Our Core Pillars</h3>
          <p className="text-xs text-slate-400">The foundational principles that guide every teacher and student at {settings.schoolName}.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: "Academic Rigor", desc: "Deep conceptual mastery across sciences, humanities, and mathematics." },
            { title: "Moral Integrity", desc: "Cultivating honesty, empathy, respect, and social responsibility." },
            { title: "Digital Literacy", desc: "Seamless integration of coding, AI tools, and modern software platforms." },
            { title: "Holistic Health", desc: "Sports, yoga, arts, music, and emotional well-being for balanced growth." },
          ].map((pillar, idx) => (
            <div key={idx} className="bg-slate-950 border border-slate-800 p-6 rounded-2xl space-y-3">
              <div className="w-8 h-8 rounded-lg bg-amber-500 text-slate-950 font-bold flex items-center justify-center text-xs">
                0{idx + 1}
              </div>
              <h4 className="text-white font-bold text-sm">{pillar.title}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
