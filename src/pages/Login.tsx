import React, { useState } from 'react';
import { User, SchoolSettings } from '../types';
import { Shield, UserCheck, Lock, ArrowRight, X, Sparkles } from 'lucide-react';

interface LoginProps {
  settings: SchoolSettings;
  defaultRole?: string;
  onLoginSuccess: (user: User) => void;
  onClose: () => void;
}

export const Login: React.FC<LoginProps> = ({ settings, defaultRole = 'student', onLoginSuccess, onClose }) => {
  const [role, setRole] = useState(defaultRole);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username || (role === 'student' ? '10A01' : role === 'parent' ? '+919555555555' : role), role })
      });
      const data = await res.json();
      if (data.success) {
        onLoginSuccess(data.user);
      } else {
        setError(data.message || 'Invalid login credentials');
      }
    } catch (err) {
      setError('Network connection error.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemoLogin = async (demoRole: string, demoUser: string) => {
    setRole(demoRole);
    setUsername(demoUser);
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: demoUser, role: demoRole })
      });
      const data = await res.json();
      if (data.success) {
        onLoginSuccess(data.user);
      } else {
        setError(data.message || 'Demo login failed');
      }
    } catch (e) {
      setError('Network error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative max-w-md w-full bg-slate-900 border border-slate-700 rounded-3xl overflow-hidden shadow-2xl p-8 space-y-6">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 rounded-xl bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-amber-500 rounded-2xl mx-auto flex items-center justify-center text-slate-950">
            <Shield className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold text-white">Portal Login</h3>
          <p className="text-xs text-slate-400">Secure access for {settings.schoolName}</p>
        </div>

        {error && (
          <div className="bg-rose-500/10 border border-rose-500/30 p-3 rounded-xl text-rose-400 text-xs">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Select Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-amber-500"
            >
              <option value="student">Student Portal</option>
              <option value="parent">Parent Portal</option>
              <option value="teacher">Teacher Portal</option>
              <option value="school_admin">School Administrator</option>
              <option value="super_admin">Super Administrator</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Username / ID / Roll No / Phone</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder={role === 'student' ? 'e.g. 10A01 or DSM2026001' : role === 'parent' ? 'e.g. +919555555555' : 'username'}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-amber-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-amber-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-3.5 rounded-xl text-xs transition-all flex items-center justify-center gap-2 shadow-lg"
          >
            {loading ? 'Authenticating...' : 'Sign In'} <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="pt-4 border-t border-slate-800 space-y-2">
          <p className="text-[11px] text-slate-400 text-center font-medium">⚡ Instant Demo Quick-Logins:</p>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleQuickDemoLogin('super_admin', 'superadmin')}
              className="bg-slate-950 hover:bg-slate-800 border border-slate-800 text-amber-400 px-3 py-2 rounded-xl text-[11px] font-semibold text-left"
            >
              👑 Super Admin
            </button>
            <button
              onClick={() => handleQuickDemoLogin('school_admin', 'admin')}
              className="bg-slate-950 hover:bg-slate-800 border border-slate-800 text-amber-400 px-3 py-2 rounded-xl text-[11px] font-semibold text-left"
            >
              🏫 School Admin
            </button>
            <button
              onClick={() => handleQuickDemoLogin('teacher', 'teacher1')}
              className="bg-slate-950 hover:bg-slate-800 border border-slate-800 text-amber-400 px-3 py-2 rounded-xl text-[11px] font-semibold text-left"
            >
              👩‍🏫 Teacher (Priya)
            </button>
            <button
              onClick={() => handleQuickDemoLogin('parent', '+919555555555')}
              className="bg-slate-950 hover:bg-slate-800 border border-slate-800 text-amber-400 px-3 py-2 rounded-xl text-[11px] font-semibold text-left"
            >
              👨‍👩‍👦 Parent (Gupta)
            </button>
            <button
              onClick={() => handleQuickDemoLogin('student', '10A01')}
              className="bg-slate-950 hover:bg-slate-800 border border-slate-800 text-amber-400 px-3 py-2 rounded-xl text-[11px] font-semibold text-left col-span-2"
            >
              🎓 Student (Aarav Gupta - 10-A)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
