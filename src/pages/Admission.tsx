import React, { useState } from 'react';
import { SchoolSettings, AdmissionApplication } from '../types';
import { CheckCircle2, Send, Sparkles, UserCheck, FileText, AlertCircle, Search } from 'lucide-react';
import confetti from 'canvas-confetti';

interface AdmissionProps {
  settings: SchoolSettings;
}

export const Admission: React.FC<AdmissionProps> = ({ settings }) => {
  const [mode, setMode] = useState<'apply' | 'track'>('apply');

  const [formData, setFormData] = useState({
    studentName: '',
    dob: '',
    gender: 'Male',
    className: 'Class 6',
    fatherName: '',
    motherName: '',
    phone: '',
    whatsapp: '',
    address: '',
    previousSchool: '',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'
  });

  const [submittedApp, setSubmittedApp] = useState<AdmissionApplication | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Track application state
  const [trackAppNo, setTrackAppNo] = useState('');
  const [trackedResult, setTrackedResult] = useState<AdmissionApplication | null>(null);
  const [trackError, setTrackError] = useState('');
  const [trackLoading, setTrackLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/admissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.success) {
        setSubmittedApp(data.application);
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      } else {
        setError(data.message || 'Failed to submit application');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleTrackApp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackAppNo.trim()) return;
    setTrackLoading(true);
    setTrackError('');
    setTrackedResult(null);

    try {
      const res = await fetch(`/api/admissions/track?appNo=${encodeURIComponent(trackAppNo.trim())}`);
      const data = await res.json();
      if (data.success) {
        setTrackedResult(data.application);
      } else {
        setTrackError(data.message || 'Application number not found.');
      }
    } catch (err) {
      setTrackError('Error connecting to admissions server.');
    } finally {
      setTrackLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-bold uppercase">
          <Sparkles className="w-3.5 h-3.5" /> Admissions 2026-2027
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Online Admission & Application Tracker</h1>
        <p className="text-sm text-slate-300">
          Apply online or track the status of your existing admission application at {settings.schoolName}.
        </p>

        <div className="flex justify-center gap-3 pt-4">
          <button
            onClick={() => setMode('apply')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${mode === 'apply' ? 'bg-amber-500 text-slate-950 shadow' : 'bg-slate-900 text-slate-300 border border-slate-800'}`}
          >
            New Admission Application
          </button>
          <button
            onClick={() => setMode('track')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${mode === 'track' ? 'bg-amber-500 text-slate-950 shadow' : 'bg-slate-900 text-slate-300 border border-slate-800'}`}
          >
            Track Existing Application
          </button>
        </div>
      </div>

      {mode === 'track' && (
        <div className="bg-slate-900 border border-slate-800 p-8 sm:p-12 rounded-3xl space-y-8 max-w-2xl mx-auto shadow-2xl">
          <div className="space-y-2 text-center">
            <h3 className="text-xl font-bold text-white">Check Admission Status</h3>
            <p className="text-xs text-slate-400">Enter your unique Application Number (e.g. APP2026001)</p>
          </div>

          <form onSubmit={handleTrackApp} className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                required
                value={trackAppNo}
                onChange={(e) => setTrackAppNo(e.target.value)}
                placeholder="Enter Application No..."
                className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-10 pr-4 py-3 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>
            <button
              type="submit"
              disabled={trackLoading}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 py-3 rounded-xl text-xs transition-all shrink-0"
            >
              {trackLoading ? 'Searching...' : 'Check Status'}
            </button>
          </form>

          {trackError && (
            <div className="bg-rose-500/10 border border-rose-500/40 p-4 rounded-xl text-rose-400 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4" /> {trackError}
            </div>
          )}

          {trackedResult && (
            <div className="bg-slate-950 border border-emerald-500/50 p-6 rounded-2xl space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-amber-400">{trackedResult.applicationNo}</span>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${trackedResult.status === 'Approved' ? 'bg-emerald-500/20 text-emerald-400' : trackedResult.status === 'Rejected' ? 'bg-rose-500/20 text-rose-400' : 'bg-amber-500/20 text-amber-400'}`}>
                  {trackedResult.status}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-slate-400 block">Student Name:</span>
                  <strong className="text-white">{trackedResult.studentName}</strong>
                </div>
                <div>
                  <span className="text-slate-400 block">Class Applying For:</span>
                  <strong className="text-white">{trackedResult.className}</strong>
                </div>
                <div>
                  <span className="text-slate-400 block">Parent Phone:</span>
                  <strong className="text-white">{trackedResult.phone}</strong>
                </div>
                <div>
                  <span className="text-slate-400 block">Submission Date:</span>
                  <strong className="text-white">{trackedResult.createdAt}</strong>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {mode === 'apply' && (
        submittedApp ? (
          <div className="bg-slate-900 border border-emerald-500/50 p-8 sm:p-12 rounded-3xl text-center space-y-6 shadow-2xl">
            <div className="w-20 h-20 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/40">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-white">Application Submitted Successfully!</h3>
              <p className="text-xs text-slate-300">Your application has been registered in our secure database.</p>
            </div>

            <div className="bg-slate-950 border border-slate-800 p-6 rounded-2xl max-w-md mx-auto text-left space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Application Number:</span>
                <strong className="text-amber-400 text-sm">{submittedApp.applicationNo}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Student Name:</span>
                <strong className="text-white">{submittedApp.studentName}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Class Applying For:</span>
                <strong className="text-white">{submittedApp.className}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Status:</span>
                <strong className="text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded">{submittedApp.status}</strong>
              </div>
            </div>

            <p className="text-xs text-slate-400 max-w-lg mx-auto">
              A confirmation notification has been queued for your WhatsApp number ({submittedApp.whatsapp}) and Email. Our admissions committee will review your documents shortly.
            </p>

            <button
              onClick={() => setSubmittedApp(null)}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 py-3 rounded-xl text-xs transition-colors"
            >
              Submit Another Application
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 p-8 sm:p-12 rounded-3xl space-y-8 shadow-2xl">
            {error && (
              <div className="bg-rose-500/10 border border-rose-500/40 p-4 rounded-xl text-rose-400 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4" /> {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300">Student Full Name *</label>
                <input
                  type="text"
                  required
                  value={formData.studentName}
                  onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                  placeholder="e.g. Aarav Gupta"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300">Date of Birth *</label>
                <input
                  type="date"
                  required
                  value={formData.dob}
                  onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300">Gender *</label>
                <select
                  value={formData.gender}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-amber-500"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300">Class Applying For *</label>
                <select
                  value={formData.className}
                  onChange={(e) => setFormData({ ...formData, className: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-amber-500"
                >
                  {['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12'].map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300">Father's Name *</label>
                <input
                  type="text"
                  required
                  value={formData.fatherName}
                  onChange={(e) => setFormData({ ...formData, fatherName: e.target.value })}
                  placeholder="Father's full name"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300">Mother's Name *</label>
                <input
                  type="text"
                  required
                  value={formData.motherName}
                  onChange={(e) => setFormData({ ...formData, motherName: e.target.value })}
                  placeholder="Mother's full name"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300">Parent / Guardian Phone *</label>
                <input
                  type="text"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300">WhatsApp Number (for automated alerts) *</label>
                <input
                  type="text"
                  required
                  value={formData.whatsapp}
                  onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300">Residential Address *</label>
              <textarea
                required
                rows={3}
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="House no, street, city, pin code"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-amber-500 resize-none"
              ></textarea>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300">Previous School Attended</label>
                <input
                  type="text"
                  value={formData.previousSchool}
                  onChange={(e) => setFormData({ ...formData, previousSchool: e.target.value })}
                  placeholder="School name & board"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300">Upload Student Photograph (URL / File)</label>
                <input
                  type="text"
                  value={formData.photo}
                  onChange={(e) => setFormData({ ...formData, photo: e.target.value })}
                  placeholder="Image URL"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-8 py-3.5 rounded-xl shadow-lg transition-all flex items-center gap-2 text-sm disabled:opacity-50"
              >
                {loading ? 'Submitting Application...' : 'Submit Admission Application'} <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        )
      )}
    </div>
  );
};
