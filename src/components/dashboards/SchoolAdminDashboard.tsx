import React, { useState } from 'react';
import { DBData, User, AdmissionApplication, NoticeRecord } from '../../types';
import { Users, DollarSign, CheckCircle2, XCircle, Bell, Plus, FileText, Send, Edit, Trash2, Eye } from 'lucide-react';

interface SchoolAdminProps {
  data: DBData;
  currentUser: User;
  onRefreshData: () => void;
}

export const SchoolAdminDashboard: React.FC<SchoolAdminProps> = ({ data, currentUser, onRefreshData }) => {
  const [activeTab, setActiveTab] = useState<'admissions' | 'fees' | 'notices' | 'students'>('notices');
  const [noticeForm, setNoticeForm] = useState({ title: '', category: 'General', audience: 'All School', content: '', author: currentUser.name });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [noticeSuccess, setNoticeSuccess] = useState(false);

  const handleUpdateAdmissionStatus = async (id: string, status: 'Approved' | 'Rejected') => {
    await fetch(`/api/admissions/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });
    onRefreshData();
  };

  const handleSaveNotice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      // Edit existing
      await fetch(`/api/notices/${editingId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(noticeForm)
      });
      setEditingId(null);
    } else {
      // Create new
      await fetch('/api/notices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(noticeForm)
      });
    }

    setNoticeSuccess(true);
    setNoticeForm({ title: '', category: 'General', audience: 'All School', content: '', author: currentUser.name });
    onRefreshData();
    setTimeout(() => setNoticeSuccess(false), 3000);
  };

  const handleEditNotice = (n: NoticeRecord) => {
    setEditingId(n.id);
    setNoticeForm({ title: n.title, category: n.category, audience: n.audience, content: n.content, author: n.author });
  };

  const handleDeleteNotice = async (id: string) => {
    if (confirm("Are you sure you want to delete this notice?")) {
      await fetch(`/api/notices/${id}`, { method: 'DELETE' });
      onRefreshData();
    }
  };

  const totalFeesCollected = data.fees.filter(f => f.status === 'Paid').reduce((acc, f) => acc + f.paidAmount, 0);
  const pendingFees = data.fees.filter(f => f.status === 'Pending').reduce((acc, f) => acc + (f.totalAmount - f.paidAmount), 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="bg-gradient-to-r from-slate-900 to-slate-950 border border-slate-800 p-8 rounded-3xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="px-3 py-1 rounded-full bg-amber-500/25 text-amber-400 font-bold text-xs uppercase">School Administration Portal</span>
          <h1 className="text-3xl font-extrabold text-white mt-2">Welcome, {currentUser.name}</h1>
          <p className="text-xs text-slate-400">Professional Admin Panel for Notices, Events, Admissions & Fees.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setActiveTab('notices')} className={`px-4 py-2 rounded-xl text-xs font-semibold ${activeTab === 'notices' ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-300 border border-slate-800'}`}>
            Notices & Events Manager
          </button>
          <button onClick={() => setActiveTab('admissions')} className={`px-4 py-2 rounded-xl text-xs font-semibold ${activeTab === 'admissions' ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-300 border border-slate-800'}`}>
            Admissions ({data.admissions.length})
          </button>
          <button onClick={() => setActiveTab('fees')} className={`px-4 py-2 rounded-xl text-xs font-semibold ${activeTab === 'fees' ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-300 border border-slate-800'}`}>
            Fee Collection
          </button>
          <button onClick={() => setActiveTab('students')} className={`px-4 py-2 rounded-xl text-xs font-semibold ${activeTab === 'students' ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-300 border border-slate-800'}`}>
            Students ({data.students.length})
          </button>
        </div>
      </div>

      {/* Analytics Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-2">
          <span className="text-xs text-slate-400 font-semibold">Total Students Enrolled</span>
          <h3 className="text-3xl font-extrabold text-white">{data.students.length}</h3>
          <p className="text-[11px] text-emerald-400 font-medium">Active academic year</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-2">
          <span className="text-xs text-slate-400 font-semibold">Fee Collection (Paid)</span>
          <h3 className="text-3xl font-extrabold text-amber-400">₹{totalFeesCollected.toLocaleString()}</h3>
          <p className="text-[11px] text-slate-400 font-medium">Verified via Gateway</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-2">
          <span className="text-xs text-slate-400 font-semibold">Pending Dues</span>
          <h3 className="text-3xl font-extrabold text-rose-400">₹{pendingFees.toLocaleString()}</h3>
          <p className="text-[11px] text-slate-400 font-medium">Automated reminders active</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-2">
          <span className="text-xs text-slate-400 font-semibold">Pending Admission Applications</span>
          <h3 className="text-3xl font-extrabold text-amber-400">{data.admissions.filter(a => a.status === 'Pending').length}</h3>
          <p className="text-[11px] text-slate-400 font-medium">Requires review</p>
        </div>
      </div>

      {activeTab === 'notices' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Editor Form */}
          <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Bell className="w-5 h-5 text-amber-400" /> {editingId ? 'Edit Notice / Event' : 'Create & Broadcast Notice'}
            </h3>

            {noticeSuccess && (
              <div className="bg-emerald-500/10 border border-emerald-500/40 p-4 rounded-xl text-emerald-400 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> Notice saved and instantly broadcasted to website & notifications!
              </div>
            )}

            <form onSubmit={handleSaveNotice} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">Notice Title *</label>
                <input
                  type="text"
                  required
                  value={noticeForm.title}
                  onChange={(e) => setNoticeForm({ ...noticeForm, title: e.target.value })}
                  placeholder="e.g. Annual Sports Meet 2026"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">Category</label>
                  <select
                    value={noticeForm.category}
                    onChange={(e) => setNoticeForm({ ...noticeForm, category: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white"
                  >
                    <option value="General">General</option>
                    <option value="Sports">Sports</option>
                    <option value="Fees">Fees</option>
                    <option value="Academics">Academics</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">Target Audience</label>
                  <select
                    value={noticeForm.audience}
                    onChange={(e) => setNoticeForm({ ...noticeForm, audience: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white"
                  >
                    <option value="All School">All School</option>
                    <option value="Parents">Parents</option>
                    <option value="Teachers">Teachers</option>
                    <option value="Class 10-A">Class 10-A</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">Notice Content *</label>
                <textarea
                  required
                  rows={4}
                  value={noticeForm.content}
                  onChange={(e) => setNoticeForm({ ...noticeForm, content: e.target.value })}
                  placeholder="Write notice details here..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white resize-none"
                ></textarea>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 py-3 rounded-xl text-xs flex items-center gap-2 shadow"
                >
                  <Send className="w-4 h-4" /> {editingId ? 'Update Notice' : 'Publish Notice'}
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={() => { setEditingId(null); setNoticeForm({ title: '', category: 'General', audience: 'All School', content: '', author: currentUser.name }); }}
                    className="bg-slate-800 text-slate-300 px-4 py-3 rounded-xl text-xs font-semibold"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Live Preview Card */}
          <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-amber-400 flex items-center gap-2 uppercase tracking-wide">
                  <Eye className="w-4 h-4" /> Live Website Preview
                </h3>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
              </div>

              <div className="bg-slate-950 border border-slate-700 p-6 rounded-2xl space-y-4 shadow-xl">
                <div className="flex justify-between items-center text-xs">
                  <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 font-bold">{noticeForm.category || 'Category'}</span>
                  <span className="text-slate-400">Target: {noticeForm.audience || 'All'}</span>
                </div>
                <h4 className="text-white font-bold text-lg">{noticeForm.title || 'Notice Title Preview'}</h4>
                <p className="text-xs text-slate-300 leading-relaxed">{noticeForm.content || 'Notice body content preview will appear here in real-time as you type...'}</p>
                <div className="pt-4 border-t border-slate-800 flex justify-between items-center text-xs text-slate-400">
                  <span>Author: {noticeForm.author}</span>
                  <span className="text-emerald-400">WhatsApp & Email Queued</span>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-6 border-t border-slate-800">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Existing Published Notices ({data.notices.length})</h4>
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {data.notices.map((n) => (
                  <div key={n.id} className="bg-slate-950 border border-slate-800 p-3 rounded-xl flex justify-between items-center text-xs">
                    <div>
                      <strong className="text-white block truncate max-w-[200px]">{n.title}</strong>
                      <span className="text-[10px] text-amber-400">{n.category} • {n.date}</span>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => handleEditNotice(n)} className="p-1.5 rounded bg-slate-800 text-slate-300 hover:text-white" title="Edit">
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => handleDeleteNotice(n.id)} className="p-1.5 rounded bg-rose-500/20 text-rose-400 hover:bg-rose-500 hover:text-white" title="Delete">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'admissions' && (
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6">
          <h3 className="text-xl font-bold text-white">Online Admission Applications</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="pb-3">App No</th>
                  <th className="pb-3">Student Name</th>
                  <th className="pb-3">Class</th>
                  <th className="pb-3">Parent / Phone</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {data.admissions.map((adm) => (
                  <tr key={adm.id} className="hover:bg-slate-950">
                    <td className="py-3 font-bold text-amber-400">{adm.applicationNo}</td>
                    <td className="py-3 font-bold text-white">{adm.studentName}</td>
                    <td className="py-3 text-slate-300">{adm.className}</td>
                    <td className="py-3 text-slate-400">{adm.fatherName} ({adm.phone})</td>
                    <td className="py-3">
                      <span className={`px-2.5 py-1 rounded font-semibold ${adm.status === 'Approved' ? 'bg-emerald-500/20 text-emerald-400' : adm.status === 'Rejected' ? 'bg-rose-500/20 text-rose-400' : 'bg-amber-500/20 text-amber-400'}`}>
                        {adm.status}
                      </span>
                    </td>
                    <td className="py-3 text-right space-x-2">
                      {adm.status === 'Pending' && (
                        <>
                          <button
                            onClick={() => handleUpdateAdmissionStatus(adm.id, 'Approved')}
                            className="bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1 rounded font-bold"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleUpdateAdmissionStatus(adm.id, 'Rejected')}
                            className="bg-rose-600 hover:bg-rose-500 text-white px-3 py-1 rounded font-bold"
                          >
                            Reject
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'fees' && (
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6">
          <h3 className="text-xl font-bold text-white">Student Fee Management & Payment Status</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="pb-3">Student Name</th>
                  <th className="pb-3">Class</th>
                  <th className="pb-3">Fee Term</th>
                  <th className="pb-3">Amount</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3">Payment Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {data.fees.map((fee) => (
                  <tr key={fee.id} className="hover:bg-slate-950">
                    <td className="py-3 font-bold text-white">{fee.studentName}</td>
                    <td className="py-3 text-slate-300">{fee.className}</td>
                    <td className="py-3 text-slate-300">{fee.term}</td>
                    <td className="py-3 font-bold text-amber-400">₹{fee.totalAmount.toLocaleString()}</td>
                    <td className="py-3">
                      <span className={`px-2.5 py-1 rounded font-semibold ${fee.status === 'Paid' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
                        {fee.status}
                      </span>
                    </td>
                    <td className="py-3 text-slate-400">
                      {fee.status === 'Paid' ? `Txn: ${fee.transactionId} (${fee.paymentMethod})` : `Due: ${fee.dueDate}`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'students' && (
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6">
          <h3 className="text-xl font-bold text-white">Registered Students</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="pb-3">Admission No</th>
                  <th className="pb-3">Student Name</th>
                  <th className="pb-3">Class</th>
                  <th className="pb-3">Roll No</th>
                  <th className="pb-3">Parent Contact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {data.students.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-950">
                    <td className="py-3 font-bold text-amber-400">{s.admissionNo}</td>
                    <td className="py-3 font-bold text-white">{s.name}</td>
                    <td className="py-3 text-slate-300">{s.className}</td>
                    <td className="py-3 text-slate-400">{s.rollNo}</td>
                    <td className="py-3 text-slate-400">{s.fatherName} ({s.phone})</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
