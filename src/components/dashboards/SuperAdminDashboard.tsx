import React, { useState } from 'react';
import { DBData, User, SchoolSettings } from '../../types';
import { Shield, Settings, Users, BookOpen, Activity, Save, CheckCircle2 } from 'lucide-react';

interface SuperAdminProps {
  data: DBData;
  currentUser: User;
  onUpdateSettings: (newSettings: SchoolSettings) => void;
}

export const SuperAdminDashboard: React.FC<SuperAdminProps> = ({ data, currentUser, onUpdateSettings }) => {
  const [settingsForm, setSettingsForm] = useState<SchoolSettings>(data.settings);
  const [success, setSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState<'settings' | 'users' | 'logs'>('settings');
  const [downloadingZip, setDownloadingZip] = useState(false);
  const [zipMessage, setZipMessage] = useState('');

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(settingsForm)
    });
    const result = await res.json();
    if (result.success) {
      onUpdateSettings(result.settings);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }
  };

  const handleDownloadNetlifyZip = async () => {
    setDownloadingZip(true);
    setZipMessage("Building production assets and packaging netlify-ready-website.zip...");
    try {
      const response = await fetch('/api/export-netlify-zip');
      if (!response.ok) throw new Error("Failed to generate ZIP");
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'netlify-ready-website.zip';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      a.remove();
      setZipMessage("Successfully downloaded netlify-ready-website.zip! Drop into Netlify to publish.");
    } catch (err: any) {
      setZipMessage("Error generating ZIP: " + err.message);
    } finally {
      setDownloadingZip(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="bg-gradient-to-r from-slate-900 to-slate-950 border border-slate-800 p-8 rounded-3xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="px-3 py-1 rounded-full bg-amber-500/25 text-amber-400 font-bold text-xs uppercase">Super Administrator Control Panel</span>
          <h1 className="text-3xl font-extrabold text-white mt-2">Welcome, {currentUser.name}</h1>
          <p className="text-xs text-slate-400">Complete system access, global school settings, and Netlify deployment export.</p>
        </div>
        <div className="flex flex-wrap gap-2 items-center">
          <button
            onClick={handleDownloadNetlifyZip}
            disabled={downloadingZip}
            className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-slate-950 font-extrabold px-5 py-2.5 rounded-xl text-xs shadow-lg transition-all flex items-center gap-2 disabled:opacity-50"
          >
            {downloadingZip ? 'Packaging ZIP...' : '📥 DOWNLOAD NETLIFY ZIP'}
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold ${activeTab === 'settings' ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-300 border border-slate-800'}`}
          >
            School Settings
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold ${activeTab === 'users' ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-300 border border-slate-800'}`}
          >
            System Users ({data.users.length})
          </button>
          <button
            onClick={() => setActiveTab('logs')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold ${activeTab === 'logs' ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-300 border border-slate-800'}`}
          >
            Audit Logs
          </button>
        </div>
      </div>

      {zipMessage && (
        <div className="bg-slate-900 border border-emerald-500/40 p-4 rounded-xl text-emerald-400 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" /> {zipMessage}
        </div>
      )}

      {success && (
        <div className="bg-emerald-500/10 border border-emerald-500/40 p-4 rounded-xl text-emerald-400 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" /> School settings updated successfully across the entire system.
        </div>
      )}

      {activeTab === 'settings' && (
        <form onSubmit={handleSaveSettings} className="bg-slate-900 border border-slate-800 p-8 sm:p-12 rounded-3xl space-y-6">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Settings className="w-5 h-5 text-amber-400" /> Global School Configuration
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">School Name</label>
              <input
                type="text"
                value={settingsForm.schoolName}
                onChange={(e) => setSettingsForm({ ...settingsForm, schoolName: e.target.value })}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Tagline</label>
              <input
                type="text"
                value={settingsForm.tagline}
                onChange={(e) => setSettingsForm({ ...settingsForm, tagline: e.target.value })}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Official Phone</label>
              <input
                type="text"
                value={settingsForm.phone}
                onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Official Email</label>
              <input
                type="text"
                value={settingsForm.email}
                onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Academic Year</label>
              <input
                type="text"
                value={settingsForm.academicYear}
                onChange={(e) => setSettingsForm({ ...settingsForm, academicYear: e.target.value })}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Principal Name</label>
              <input
                type="text"
                value={settingsForm.principalName}
                onChange={(e) => setSettingsForm({ ...settingsForm, principalName: e.target.value })}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Campus Address</label>
            <input
              type="text"
              value={settingsForm.address}
              onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Principal's Message</label>
            <textarea
              rows={4}
              value={settingsForm.principalMessage}
              onChange={(e) => setSettingsForm({ ...settingsForm, principalMessage: e.target.value })}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white resize-none"
            ></textarea>
          </div>

          <div className="flex justify-end pt-4">
            <button
              type="submit"
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-8 py-3.5 rounded-xl text-xs transition-all flex items-center gap-2"
            >
              <Save className="w-4 h-4" /> Save System Settings
            </button>
          </div>
        </form>
      )}

      {activeTab === 'users' && (
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6">
          <h3 className="text-xl font-bold text-white">Registered System Users & Roles</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="pb-3">Name</th>
                  <th className="pb-3">Username</th>
                  <th className="pb-3">Role</th>
                  <th className="pb-3">Email</th>
                  <th className="pb-3">Phone</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {data.users.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-950">
                    <td className="py-3 font-bold text-white">{u.name}</td>
                    <td className="py-3 text-amber-400">{u.username}</td>
                    <td className="py-3"><span className="px-2.5 py-1 rounded bg-slate-800 text-slate-300">{u.role.toUpperCase()}</span></td>
                    <td className="py-3 text-slate-400">{u.email}</td>
                    <td className="py-3 text-slate-400">{u.phone}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'logs' && (
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6">
          <h3 className="text-xl font-bold text-white">Security & Audit Activity Logs</h3>
          <div className="space-y-3">
            {data.activityLogs.map((log) => (
              <div key={log.id} className="bg-slate-950 border border-slate-800 p-4 rounded-xl flex flex-col sm:flex-row justify-between gap-2 text-xs">
                <div>
                  <strong className="text-amber-400 block mb-0.5">{log.action}</strong>
                  <span className="text-slate-300">{log.details}</span>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-slate-400 block">{log.timestamp}</span>
                  <span className="text-emerald-400 text-[11px]">User: {log.user}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
