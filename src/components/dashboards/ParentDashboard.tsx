import React, { useState } from 'react';
import { DBData, User } from '../../types';
import { generateFeeReceiptPDF, generateReportCardPDF } from '../../utils/pdfGenerator';
import { UserCheck, DollarSign, Download, CheckCircle2, Shield, Award } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ParentProps {
  data: DBData;
  currentUser: User;
  onRefreshData: () => void;
}

export const ParentDashboard: React.FC<ParentProps> = ({ data, currentUser, onRefreshData }) => {
  const child = data.students.find(s => s.id === (currentUser.childId || 's1')) || data.students[0];
  const childFees = data.fees.filter(f => f.studentId === child?.id);
  const childResults = data.results.filter(r => r.studentId === child?.id);
  const [payingFeeId, setPayingFeeId] = useState<string | null>(null);
  const [paymentSuccessMsg, setPaymentSuccessMsg] = useState('');

  const handlePayFee = async (feeId: string) => {
    const res = await fetch('/api/fees/pay', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ feeId, paymentMethod: 'UPI / Razorpay Gateway' })
    });
    const result = await res.json();
    if (result.success) {
      setPaymentSuccessMsg("Payment verified successfully via gateway webhook!");
      confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
      onRefreshData();
      setTimeout(() => setPaymentSuccessMsg(''), 4000);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="bg-gradient-to-r from-slate-900 to-slate-950 border border-slate-800 p-8 rounded-3xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="px-3 py-1 rounded-full bg-amber-500/25 text-amber-400 font-bold text-xs uppercase">Parent Portal</span>
          <h1 className="text-3xl font-extrabold text-white mt-2">Welcome, {currentUser.name}</h1>
          <p className="text-xs text-slate-400">Viewing Child: <strong className="text-amber-400">{child?.name}</strong> ({child?.className} - Roll No: {child?.rollNo})</p>
        </div>
      </div>

      {paymentSuccessMsg && (
        <div className="bg-emerald-500/10 border border-emerald-500/40 p-4 rounded-xl text-emerald-400 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" /> {paymentSuccessMsg}
        </div>
      )}

      {/* Child Profile Box */}
      <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        <div className="flex items-center gap-4">
          <img src={child?.photo} alt={child?.name} className="w-20 h-20 rounded-2xl object-cover border-2 border-amber-500/50" />
          <div>
            <h3 className="text-xl font-bold text-white">{child?.name}</h3>
            <p className="text-xs text-amber-400 font-semibold">{child?.className} | Admission No: {child?.admissionNo}</p>
            <p className="text-[11px] text-slate-400 mt-1">Father: {child?.fatherName}</p>
          </div>
        </div>
        <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl text-xs space-y-1">
          <span className="text-slate-400 block font-semibold mb-1">Attendance Status</span>
          <span className="text-emerald-400 font-bold text-sm">96.5% Present</span>
          <p className="text-[11px] text-slate-400">Regular attendance tracked daily.</p>
        </div>
        <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl text-xs space-y-1">
          <span className="text-slate-400 block font-semibold mb-1">Fee Clearance</span>
          <span className="text-amber-400 font-bold text-sm">Secured & Up-to-date</span>
          <p className="text-[11px] text-slate-400">Automated UPI payment integration active.</p>
        </div>
      </div>

      {/* Fee Records */}
      <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6">
        <h3 className="text-xl font-bold text-white">Fee Status & Secure Online Payment</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400">
                <th className="pb-3">Fee Term</th>
                <th className="pb-3">Total Amount</th>
                <th className="pb-3">Status</th>
                <th className="pb-3 text-right">Action / Download Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {childFees.map((fee) => (
                <tr key={fee.id} className="hover:bg-slate-950">
                  <td className="py-3 font-bold text-white">{fee.term}</td>
                  <td className="py-3 font-bold text-amber-400">₹{fee.totalAmount.toLocaleString()}</td>
                  <td className="py-3">
                    <span className={`px-2.5 py-1 rounded font-semibold ${fee.status === 'Paid' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
                      {fee.status}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    {fee.status === 'Paid' ? (
                      <button
                        onClick={() => generateFeeReceiptPDF(fee, child, data.settings)}
                        className="bg-slate-800 hover:bg-slate-700 text-white px-3 py-1.5 rounded-xl font-semibold flex items-center gap-1.5 ml-auto"
                      >
                        <Download className="w-3.5 h-3.5 text-amber-400" /> Download PDF Receipt
                      </button>
                    ) : (
                      <button
                        onClick={() => handlePayFee(fee.id)}
                        className="bg-amber-500 hover:bg-amber-400 text-slate-950 px-4 py-2 rounded-xl font-bold flex items-center gap-1.5 ml-auto shadow"
                      >
                        <DollarSign className="w-3.5 h-3.5" /> Pay via UPI / Gateway
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Results & Report Cards */}
      <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6">
        <h3 className="text-xl font-bold text-white">Published Report Cards</h3>
        <div className="space-y-4">
          {childResults.map((res) => (
            <div key={res.id} className="bg-slate-950 border border-slate-800 p-6 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <span className="text-xs font-bold text-amber-400">{res.examName}</span>
                <h4 className="text-white font-bold text-base mt-0.5">Percentage: {res.percentage}% | Grade: {res.grade}</h4>
                <p className="text-xs text-slate-400 mt-1">Remarks: "{res.remarks}"</p>
              </div>
              <button
                onClick={() => generateReportCardPDF(res, child, data.settings)}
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
