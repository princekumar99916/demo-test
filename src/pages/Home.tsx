import React from 'react';
import { SchoolSettings } from '../types';
import { GraduationCap, Award, BookOpen, Users, ShieldCheck, ArrowRight, CheckCircle2, Calendar, Sparkles, Trophy } from 'lucide-react';

interface HomeProps {
  settings: SchoolSettings;
  setActivePage: (page: string) => void;
  notices: any[];
}

export const Home: React.FC<HomeProps> = ({ settings, setActivePage, notices }) => {
  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 py-24 sm:py-32 border-b border-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(212,175,55,0.08),transparent_50%)]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-xs font-bold tracking-wide uppercase">
                <Sparkles className="w-3.5 h-3.5" /> Admissions Open for Academic Year {settings.academicYear}
              </div>
              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold text-white tracking-tight leading-tight">
                Empowering Minds, <span className="bg-gradient-to-r from-amber-400 to-amber-200 bg-clip-text text-transparent">Shape the Future</span> at {settings.schoolName}
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
                {settings.tagline}. We blend rigorous academic standards with advanced digital literacy, moral values, and global competencies.
              </p>
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start pt-2">
                <button
                  onClick={() => setActivePage('admission')}
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-7 py-3.5 rounded-xl shadow-lg shadow-amber-500/20 transition-all flex items-center gap-2 text-sm"
                >
                  Apply Online Now <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setActivePage('about')}
                  className="bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 font-semibold px-7 py-3.5 rounded-xl transition-all text-sm"
                >
                  Explore Campus
                </button>
              </div>

              {/* Key Trust badges */}
              <div className="pt-6 grid grid-cols-3 gap-4 border-t border-slate-800/80 text-left">
                <div>
                  <h4 className="text-2xl font-black text-amber-400">100%</h4>
                  <p className="text-xs text-slate-400 font-medium">Board Exam Success</p>
                </div>
                <div>
                  <h4 className="text-2xl font-black text-amber-400">30+</h4>
                  <p className="text-xs text-slate-400 font-medium">Advanced Labs</p>
                </div>
                <div>
                  <h4 className="text-2xl font-black text-amber-400">1:15</h4>
                  <p className="text-xs text-slate-400 font-medium">Faculty Ratio</p>
                </div>
              </div>
            </div>

            {/* Hero Image / Card */}
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-purple-600 rounded-3xl blur-xl opacity-20 animate-pulse"></div>
              <div className="relative rounded-2xl overflow-hidden border border-slate-700 shadow-2xl bg-slate-900">
                <img
                  src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800"
                  alt="School Campus"
                  className="w-full h-[400px] object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex flex-col justify-end p-6">
                  <div className="bg-slate-900/90 backdrop-blur-md border border-slate-800 p-4 rounded-xl flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-bold text-sm">Automated Smart Campus</h4>
                      <p className="text-xs text-slate-400">Integrated ERP for Admissions, Fees & Results</p>
                    </div>
                    <span className="w-3 h-3 rounded-full bg-emerald-500 animate-ping"></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* House Points Leaderboard */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-400 uppercase">
                <Trophy className="w-4 h-4" /> Inter-House Championship
              </div>
              <h3 className="text-2xl font-extrabold text-white mt-1">House Points Leaderboard 2026</h3>
            </div>
            <span className="text-xs text-slate-400 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800">Updated Daily</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { house: "Aryabhatta House", color: "from-blue-500 to-blue-700", points: "2,480 pts", status: "1st Place 🏆" },
              { house: "Ramanujan House", color: "from-amber-500 to-amber-700", points: "2,350 pts", status: "2nd Place" },
              { house: "Tagore House", color: "from-emerald-500 to-emerald-700", points: "2,190 pts", status: "3rd Place" },
              { house: "Kalam House", color: "from-purple-500 to-purple-700", points: "2,110 pts", status: "4th Place" },
            ].map((h, i) => (
              <div key={i} className="bg-slate-950 border border-slate-800 p-6 rounded-2xl space-y-3 relative overflow-hidden">
                <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${h.color}`}></div>
                <h4 className="text-white font-bold text-base">{h.house}</h4>
                <div className="flex justify-between items-end">
                  <span className="text-2xl font-black text-amber-400">{h.points}</span>
                  <span className="text-xs font-bold text-slate-300 bg-slate-900 px-2.5 py-1 rounded-lg">{h.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <h2 className="text-xs font-bold text-amber-400 tracking-wider uppercase">Why Choose {settings.schoolName}</h2>
          <h3 className="text-3xl font-extrabold text-white">An Environment Built for Excellence</h3>
          <p className="text-xs text-slate-400">We provide world-class infrastructure, expert mentors, and a balanced curriculum for holistic growth.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: GraduationCap, title: "World-Class Academics", desc: "Advanced STEM curriculum, Olympiad training, and interactive smart classrooms." },
            { icon: Award, title: "Experienced Faculty", desc: "Distinguished educators and researchers dedicated to student success and mentorship." },
            { icon: BookOpen, title: "Modern Laboratories", desc: "State-of-the-art physics, chemistry, biology, and computer coding labs." },
            { icon: ShieldCheck, title: "Smart ERP & Safety", desc: "Automated attendance, online fee payment, GPS transport tracking, and 24/7 security." },
          ].map((item, idx) => (
            <div key={idx} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-amber-500/50 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center mb-4 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                <item.icon className="w-6 h-6" />
              </div>
              <h4 className="text-white font-bold text-base mb-2">{item.title}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Alumni Spotlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <h2 className="text-xs font-bold text-amber-400 tracking-wider uppercase">Alumni Network</h2>
          <h3 className="text-3xl font-extrabold text-white">Shaping Global Leaders</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: "Dr. Rohan Malhotra", batch: "Batch of 2018", role: "AI Researcher at MIT, USA", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200", quote: "DiziMedia School instilled in me the curiosity and discipline that paved the way for my research career." },
            { name: "Priya Sengupta", batch: "Batch of 2020", role: "Software Engineer at Google", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200", quote: "The computer labs and coding mentors at DiziMedia gave me a massive head start in tech." },
            { name: "Arjun Kapoor", batch: "Batch of 2019", role: "IIT Delhi & Startup Founder", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200", quote: "Leadership opportunities in student council helped me build confidence and problem-solving skills." },
          ].map((alumni, i) => (
            <div key={i} className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-4">
              <div className="flex items-center gap-4">
                <img src={alumni.image} alt={alumni.name} className="w-14 h-14 rounded-2xl object-cover border border-amber-500/50" />
                <div>
                  <h4 className="text-white font-bold text-sm">{alumni.name}</h4>
                  <p className="text-xs text-amber-400 font-medium">{alumni.role}</p>
                  <span className="text-[10px] text-slate-400">{alumni.batch}</span>
                </div>
              </div>
              <p className="text-xs text-slate-300 italic leading-relaxed">"{alumni.quote}"</p>
            </div>
          ))}
        </div>
      </section>

      {/* Principal Desk Preview */}
      <section className="bg-slate-900 border-y border-slate-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">
            <div className="relative">
              <div className="rounded-2xl overflow-hidden border border-slate-700 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1544717305-2782549b5136?w=600"
                  alt="Principal"
                  className="w-full h-[350px] object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-2 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-bold uppercase">
                Principal's Message
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">"Education is not merely the loading of youth with knowledge, but inspiring them to seek truth."</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {settings.principalMessage}
              </p>
              <div>
                <h4 className="text-white font-bold text-sm">{settings.principalName}</h4>
                <p className="text-xs text-amber-400">Principal, {settings.schoolName}</p>
              </div>
              <button
                onClick={() => setActivePage('principal')}
                className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-5 py-2.5 rounded-xl text-xs transition-colors"
              >
                Read Full Message
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Notices Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-xs font-bold text-amber-400 tracking-wider uppercase">Announcements</h2>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">Latest Circulars & Notices</h3>
          </div>
          <button
            onClick={() => setActivePage('notices')}
            className="text-amber-400 hover:text-amber-300 text-xs font-bold flex items-center gap-1"
          >
            View All Notices <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {notices.slice(0, 3).map((notice) => (
            <div key={notice.id} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between hover:border-slate-700 transition-all">
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-400 font-semibold">{notice.category}</span>
                  <span className="text-slate-400 flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {notice.date}</span>
                </div>
                <h4 className="text-white font-bold text-base line-clamp-2">{notice.title}</h4>
                <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">{notice.content}</p>
              </div>
              <div className="pt-4 mt-4 border-t border-slate-800 flex justify-between items-center text-xs text-slate-400">
                <span>By: {notice.author}</span>
                <span className="text-emerald-400 font-semibold">Verified Notice</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
