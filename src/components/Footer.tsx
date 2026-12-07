import React from 'react';
import { SchoolSettings } from '../types';
import { GraduationCap, Phone, Mail, MapPin, Globe, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

interface FooterProps {
  settings: SchoolSettings;
  setActivePage: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ settings, setActivePage }) => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Col 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center text-slate-950 font-bold">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white tracking-wide">{settings.schoolName}</h3>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              {settings.tagline}. Delivering world-class education, values, and holistic development for future leaders.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href={settings.socialLinks.facebook} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-amber-400 hover:border-amber-500/50 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href={settings.socialLinks.twitter} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-amber-400 hover:border-amber-500/50 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href={settings.socialLinks.instagram} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-amber-400 hover:border-amber-500/50 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href={settings.socialLinks.youtube} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-amber-400 hover:border-amber-500/50 transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider border-l-2 border-amber-500 pl-3">Quick Links</h4>
            <ul className="space-y-2 text-xs">
              <li><button onClick={() => setActivePage('about')} className="hover:text-amber-400 transition-colors">About School</button></li>
              <li><button onClick={() => setActivePage('principal')} className="hover:text-amber-400 transition-colors">Principal's Desk</button></li>
              <li><button onClick={() => setActivePage('academics')} className="hover:text-amber-400 transition-colors">Academics Curriculum</button></li>
              <li><button onClick={() => setActivePage('admission')} className="hover:text-amber-400 transition-colors">Online Admission 2026</button></li>
              <li><button onClick={() => setActivePage('notices')} className="hover:text-amber-400 transition-colors">Circulars & Notices</button></li>
            </ul>
          </div>

          {/* Col 3: Portals */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider border-l-2 border-amber-500 pl-3">School Portals</h4>
            <ul className="space-y-2 text-xs">
              <li><button onClick={() => setActivePage('contact')} className="hover:text-amber-400 transition-colors">Student Login & Portal</button></li>
              <li><button onClick={() => setActivePage('contact')} className="hover:text-amber-400 transition-colors">Parent Fee & Attendance Portal</button></li>
              <li><button onClick={() => setActivePage('contact')} className="hover:text-amber-400 transition-colors">Teacher Attendance & Grades</button></li>
              <li><button onClick={() => setActivePage('contact')} className="hover:text-amber-400 transition-colors">Admin & Management Dashboard</button></li>
              <li><button onClick={() => setActivePage('contact')} className="hover:text-amber-400 transition-colors">IT Helpdesk Support</button></li>
            </ul>
          </div>

          {/* Col 4: Contact info */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider border-l-2 border-amber-500 pl-3">Contact Information</h4>
            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{settings.phone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{settings.email}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{settings.workingHours}</span>
              </div>
            </div>
          </div>

        </div>

        <div className="mt-12 pt-8 border-t border-slate-900 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {settings.schoolName}. All Rights Reserved. Powered by Automated School Management Suite.</p>
          <div className="flex gap-6 mt-4 sm:mt-0">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-400 cursor-pointer">DPDP Compliance</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
