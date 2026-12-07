import React, { useState } from 'react';
import { DBData, User } from '../../types';
import { Users, CheckCircle2, Award, Calendar, Send } from 'lucide-react';

interface TeacherProps {
  data: DBData;
  currentUser: User;
  onRefreshData: () => void;
}

export const TeacherDashboard: React.FC<TeacherProps> = ({ data, currentUser, onRefreshData }) => {
  const [activeTab, setActiveTab] = useState<'attendance' | 'results'>('attendance');
  const [selectedClass, setSelectedClass] = useState(currentUser.classAssigned || 'Class 10-A');
  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendanceRecords, setAttendanceRecords] = useState<Record<string, 'Present' | 'Absent' | 'Leave'>>({
    's1': 'Present',
    's2': 'Present'
  });
  const [attendanceSuccess, setAttendanceSuccess] = useState(false);

  // Result entry state
  const [selectedStudentId, setSelectedStudentId] = useState(data.students[0]?.id || '');
  const [examName, setExamName] = useState('Final Term Examination 2026');
  const [marks, setMarks] = useState<Record<string, number>>({
    'Mathematics': 88,
    'Science': 90,
    'English': 85,
    'Social Science': 82,
    'Hindi': 88
  });
  const [remarks, setRemarks] = useState('Excellent academic progress and disciplined behavior.');
  const [resultSuccess, setResultSuccess] = useState(false);

  const studentsInClass = data.students.filter(s => s.className === selectedClass);

  const handleMarkAttendance = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/attendance', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        date: attendanceDate,
        className: selectedClass,
        records: attendanceRecords,
        markedBy: currentUser.name
      })
    });
    const result = await res.json();
    if (result.success) {
      setAttendanceSuccess(true);
      onRefreshData();
      setTimeout(() => setAttendanceSuccess(false), 3000);
    }
  };

  const handlePublishResult = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/results', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        studentId: selectedStudentId,
        examName,
        marks,
        remarks
      })
    });
    const result = await res.json();
    if (result.success) {
      setResultSuccess(true);
      onRefreshData();
      setTimeout(() => setResultSuccess(false), 3000);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="bg-gradient-to-r from-slate-900 to-slate-950 border border-slate-800 p-8 rounded-3xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="px-3 py-1 rounded-full bg-amber-500/25 text-amber-400 font-bold text-xs uppercase">Teacher Portal</span>
          <h1 className="text-3xl font-extrabold text-white mt-2">Welcome, {currentUser.name}</h1>
          <p className="text-xs text-slate-400">Assigned Class: <strong className="text-amber-400">{selectedClass}</strong></p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setActiveTab('attendance')} className={`px-4 py-2 rounded-xl text-xs font-semibold ${activeTab === 'attendance' ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-300 border border-slate-800'}`}>
            Mark Attendance
          </button>
          <button onClick={() => setActiveTab('results')} className={`px-4 py-2 rounded-xl text-xs font-semibold ${activeTab === 'results' ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-300 border border-slate-800'}`}>
            Enter Student Marks
          </button>
        </div>
      </div>

      {activeTab === 'attendance' && (
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-amber-400" /> Student Attendance Automation
            </h3>
            <div className="flex items-center gap-3">
              <label className="text-xs text-slate-400">Date:</label>
              <input
                type="date"
                value={attendanceDate}
                onChange={(e) => setAttendanceDate(e.target.value)}
                className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>
          </div>

          {attendanceSuccess && (
            <div className="bg-emerald-500/10 border border-emerald-500/40 p-4 rounded-xl text-emerald-400 text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> Attendance finalized and parent notifications queued successfully.
            </div>
          )}

          <form onSubmit={handleMarkAttendance} className="space-y-6">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="pb-3">Roll No</th>
                    <th className="pb-3">Student Name</th>
                    <th className="pb-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {studentsInClass.map((s) => (
                    <tr key={s.id} className="hover:bg-slate-950">
                      <td className="py-3 text-amber-400 font-bold">{s.rollNo}</td>
                      <td className="py-3 text-white font-bold">{s.name}</td>
                      <td className="py-3">
                        <select
                          value={attendanceRecords[s.id] || 'Present'}
                          onChange={(e) => setAttendanceRecords({ ...attendanceRecords, [s.id]: e.target.value as any })}
                          className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-white"
                        >
                          <option value="Present">Present</option>
                          <option value="Absent">Absent</option>
                          <option value="Leave">On Leave</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <button
              type="submit"
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 py-3 rounded-xl text-xs flex items-center gap-2"
            >
              <Send className="w-4 h-4" /> Finalize & Submit Attendance
            </button>
          </form>
        </div>
      )}

      {activeTab === 'results' && (
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-400" /> Enter Student Marks & Report Card Data
          </h3>

          {resultSuccess && (
            <div className="bg-emerald-500/10 border border-emerald-500/40 p-4 rounded-xl text-emerald-400 text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> Student result calculated, grades assigned, and report card published successfully.
            </div>
          )}

          <form onSubmit={handlePublishResult} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">Select Student</label>
                <select
                  value={selectedStudentId}
                  onChange={(e) => setSelectedStudentId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white"
                >
                  {data.students.map(s => (
                    <option key={s.id} value={s.id}>{s.name} ({s.admissionNo} - {s.className})</option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">Examination Name</label>
                <input
                  type="text"
                  value={examName}
                  onChange={(e) => setExamName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white"
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-semibold text-slate-300">Subject Marks (Out of 100)</label>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                {['Mathematics', 'Science', 'English', 'Social Science', 'Hindi'].map(sub => (
                  <div key={sub} className="bg-slate-950 border border-slate-800 p-4 rounded-2xl space-y-1">
                    <span className="text-xs text-slate-400 font-semibold">{sub}</span>
                    <input
                      type="number"
                      max={100}
                      min={0}
                      value={marks[sub] || 0}
                      onChange={(e) => setMarks({ ...marks, [sub]: Number(e.target.value) })}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white font-bold"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Teacher Remarks</label>
              <input
                type="text"
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white"
              />
            </div>

            <button
              type="submit"
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 py-3 rounded-xl text-xs flex items-center gap-2"
            >
              <Send className="w-4 h-4" /> Calculate & Publish Report Card
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
