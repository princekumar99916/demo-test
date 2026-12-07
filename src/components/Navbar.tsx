import React, { useState } from 'react';
import { SchoolSettings, User } from '../types';
import { GraduationCap, Menu, X, Phone, Mail, Shield, UserCheck, ChevronDown } from 'lucide-react';

interface NavbarProps {
  settings: SchoolSettings;
  activePage: string;
  setActivePage: (page: string) => void;
  currentUser: User | null;
  onOpenLogin: (role?: string) => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  settings,
  activePage,
  setActivePage,
  currentUser,
  onOpenLogin,
  onLogout
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'principal', label: "Principal's Message" },
    { id: 'academics', label: 'Academics' },
    { id: 'facilities', label: 'Facilities' },
    { id: 'teachers', label: 'Faculty' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'events', label: 'Events' },
    { id: 'notices', label: 'Notices' },
    { id: 'admission', label: 'Admission 2026' },
    { id: 'contact', label: 'Contact Us' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-slate-950/95 backdrop-blur-md border-b border-slate-800">
      {/* Top bar */}
      <div className="bg-slate-900 border-b border-slate-800 text-xs text-slate-400 py-1.5 px-4 sm:px-8 flex justify-between items-center">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-1.5 hover:text-amber-400 transition-colors">
            <Phone className="w-3.5 h-3.5 text-amber-400" /> {settings.phone}
          </span>
          <span className="hidden sm:flex items-center gap-1.5 hover:text-amber-400 transition-colors">
            <Mail className="w-3.5 h-3.5 text-amber-400" /> {settings.email}
          </span>
        </div>
        <div className="flex items-center gap-4 font-medium">
          <span className="text-amber-400 font-semibold">Academic Year: {settings.academicYear}</span>
          {!currentUser ? (
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 px-3 py-1 rounded font-bold transition-all flex items-center gap-1 shadow-sm"
              >
                <UserCheck className="w-3.5 h-3.5" /> Portal Login <ChevronDown className="w-3 h-3" />
              </button>
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-slate-900 border border-slate-700 rounded-lg shadow-xl py-2 z-50">
                  <button onClick={() => { onOpenLogin('student'); setDropdownOpen(false); }} className="w-full text-left px-4 py-2 text-slate-200 hover:bg-slate-800 text-xs font-semibold">Student Portal</button>
                  <button onClick={() => { onOpenLogin('parent'); setDropdownOpen(false); }} className="w-full text-left px-4 py-2 text-slate-200 hover:bg-slate-800 text-xs font-semibold">Parent Portal</button>
                  <button onClick={() => { onOpenLogin('teacher'); setDropdownOpen(false); }} className="w-full text-left px-4 py-2 text-slate-200 hover:bg-slate-800 text-xs font-semibold">Teacher Portal</button>
                  <button onClick={() => { onOpenLogin('school_admin'); setDropdownOpen(false); }} className="w-full text-left px-4 py-2 text-slate-200 hover:bg-slate-800 text-xs font-semibold">School Admin</button>
                  <button onClick={() => { onOpenLogin('super_admin'); setDropdownOpen(false); }} className="w-full text-left px-4 py-2 text-amber-400 hover:bg-slate-800 text-xs font-semibold border-t border-slate-800">Super Admin</button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <span className="text-slate-300">Welcome, <strong className="text-amber-400">{currentUser.name}</strong> ({currentUser.role.replace('_', ' ').toUpperCase()})</span>
              <button
                onClick={onLogout}
                className="bg-rose-600/80 hover:bg-rose-600 text-white px-2.5 py-0.5 rounded text-xs transition-colors"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div 
          onClick={() => setActivePage('home')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform">
            <GraduationCap className="w-7 h-7 text-slate-950" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-100 to-amber-200 bg-clip-text text-transparent">
              {settings.schoolName}
            </h1>
            <p className="text-xs text-amber-400/90 font-medium tracking-wide">
              {settings.tagline}
            </p>
          </div>
        </div>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => setActivePage(link.id)}
              className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                activePage === link.id
                  ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30 shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-900'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Mobile menu button */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-900 border-b border-slate-800 px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => { setActivePage(link.id); setMobileMenuOpen(false); }}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                activePage === link.id
                  ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};
