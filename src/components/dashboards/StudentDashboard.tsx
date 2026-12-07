import React from 'react';
import { DBData, User } from '../../types';
import { generateReportCardPDF } from '../../utils/pdfGenerator';
import { GraduationCap, Award, Calendar, Download } from 'lucide-react';

interface StudentProps {
  data: DBData;
  currentUser: User;
}

export const StudentDashboard: React.FC<StudentProps> = ({ data, currentUser }) => {
  const student = data.students.find(s => s.admissionNo === currentUser.username || s.id === currentUser.id) || data.students[0];
  const studentResults = data.results.filter(r => r.studentId === student?.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="bg-gradient-to-r from-slate-900 to-slate-950 border border-slate-800 p-8 rounded-3xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="px-3 py-1 rounded-full bg-amber-500/25 text-amber-400 font-bold text-xs uppercase">Student Portal</span>
          <h1 className="text-3xl font-extrabold text-white mt-2">Welcome, {student?.name}</h1>
          <p className="text-xs text-slate-400">Class: <strong className="text-amber-400">{student?.className}</strong> | Roll No: {student?.rollNo} | Admission No: {student?.admissionNo}</p>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        <div className="flex items-center gap-4">
          <img src={student?.photo} alt={student?.name} className="w-20 h-20 rounded-2xl object-cover border-2 border-amber-500/50" />
          <div>
            <h3 className="text-xl font-bold text-white">{student?.name}</h3>
            <p className="text-xs text-amber-400 font-semibold">{student?.className}</p>
            <p className="text-[11px] text-slate-400 mt-1">Father: {student?.fatherName}</p>
          </div>
        </div>
        <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl text-xs space-y-1">
          <span className="text-slate-400 block font-semibold mb-1">Attendance Record</span>
          <span className="text-emerald-400 font-bold text-sm">96.5% Present</span>
          <p className="text-[11px] text-slate-400">Verified by Class Teacher</p>
        </div>
        <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl text-xs space-y-1">
          <span className="text-slate-400 block font-semibold mb-1">Academic Standing</span>
          <span className="text-amber-400 font-bold text-sm">Distinction (A+)</span>
          <p className="text-[11px] text-slate-400">Consistent high performance</p>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6">
        <h3 className="text-xl font-bold text-white">Published Academic Results & Report Cards</h3>
        <div className="space-y-4">
          {studentResults.map((res) => (
            <div key={res.id} className="bg-slate-950 border border-slate-800 p-6 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <span className="text-xs font-bold text-amber-400">{res.examName}</span>
                <h4 className="text-white font-bold text-base mt-0.5">Score: {res.obtainedMarks} / {res.totalMarks} ({res.percentage}%) - Grade: {res.grade}</h4>
                <p className="text-xs text-slate-400 mt-1">Teacher Remarks: "{res.remarks}"</p>
              </div>
              <button
                onClick={() => generateReportCardPDF(res, student, data.settings)}
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 shadow"
              >
                <Download className="w-4 h-4" /> Download Report Card PDF
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
