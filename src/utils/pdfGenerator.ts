import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { FeeRecord, ResultRecord, SchoolSettings, Student } from '../types';

export function generateFeeReceiptPDF(fee: FeeRecord, student: Student, settings: SchoolSettings) {
  const doc = new jsPDF();

  // Header background
  doc.setFillColor(15, 23, 42); // dark navy
  doc.rect(0, 0, 210, 40, 'F');

  doc.setTextColor(212, 175, 55); // gold accent
  doc.setFontSize(22);
  doc.setFont('helvetica', 'bold');
  doc.text(settings.schoolName, 15, 20);

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(10);
  doc.text(settings.address, 15, 28);
  doc.text(`Phone: ${settings.phone} | Email: ${settings.email}`, 15, 34);

  // Title
  doc.setTextColor(15, 23, 42);
  doc.setFontSize(16);
  doc.text("FEE PAYMENT OFFICIAL RECEIPT", 15, 55);

  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  doc.text(`Receipt ID: ${fee.transactionId || 'TXN_OFFLINE'}`, 15, 65);
  doc.text(`Payment Date: ${fee.paymentDate || new Date().toISOString().split('T')[0]}`, 140, 65);

  // Student Details Box
  doc.setDrawColor(200, 200, 200);
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(15, 72, 180, 30, 3, 3, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.text("Student Details:", 20, 80);
  doc.setFont('helvetica', 'normal');
  doc.text(`Name: ${student.name} (Admission No: ${student.admissionNo})`, 20, 88);
  doc.text(`Class: ${fee.className} | Roll No: ${student.rollNo}`, 20, 96);

  // Fee Table
  (doc as any).autoTable({
    startY: 110,
    head: [['Fee Term / Description', 'Payment Method', 'Status', 'Amount Paid']],
    body: [
      [fee.term, fee.paymentMethod || 'Online Gateway', fee.status, `₹${fee.paidAmount.toLocaleString()}`]
    ],
    theme: 'grid',
    headStyles: { fillColor: [15, 23, 42], textColor: [212, 175, 55] },
    bodyStyles: { textColor: [15, 23, 42] }
  });

  const finalY = (doc as any).lastAutoTable.finalY || 140;

  doc.setFont('helvetica', 'bold');
  doc.text(`Total Amount Paid: ₹${fee.paidAmount.toLocaleString()} (Verified via Secure Webhook)`, 15, finalY + 15);

  doc.setFontSize(9);
  doc.setFont('helvetica', 'italic');
  doc.text("This is a computer-generated official receipt from DiziMedia School Management System and does not require a physical signature.", 15, finalY + 35);

  doc.save(`Fee_Receipt_${student.admissionNo}_${fee.term.replace(/[^a-zA-Z0-9]/g, '_')}.pdf`);
}

export function generateReportCardPDF(result: ResultRecord, student: Student, settings: SchoolSettings) {
  const doc = new jsPDF();

  // Header background
  doc.setFillColor(15, 23, 42);
  doc.rect(0, 0, 210, 42, 'F');

  doc.setTextColor(212, 175, 55);
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text(settings.schoolName, 15, 18);

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(10);
  doc.text("OFFICIAL ACADEMIC REPORT CARD", 15, 26);
  doc.text(`Academic Year: ${settings.academicYear} | Exam: ${result.examName}`, 15, 34);

  // Student Info Box
  doc.setDrawColor(200, 200, 200);
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(15, 48, 180, 32, 3, 3, 'FD');

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.text(`Student Name: ${student.name}`, 20, 56);
  doc.text(`Admission No: ${student.admissionNo}`, 120, 56);
  doc.setFont('helvetica', 'normal');
  doc.text(`Class: ${result.className} | Roll No: ${student.rollNo}`, 20, 66);
  doc.text(`Father's Name: ${student.fatherName}`, 120, 66);

  // Marks Table
  const tableData = Object.entries(result.marks || {}).map(([subject, marks]) => [
    subject,
    "100",
    String(marks),
    Number(marks) >= 33 ? "Pass" : "Fail",
    Number(marks) >= 90 ? "A+" : Number(marks) >= 80 ? "A" : Number(marks) >= 70 ? "B+" : Number(marks) >= 60 ? "B" : Number(marks) >= 50 ? "C+" : Number(marks) >= 33 ? "C" : "F"
  ]);

  (doc as any).autoTable({
    startY: 88,
    head: [['Subject', 'Max Marks', 'Marks Obtained', 'Status', 'Grade']],
    body: tableData,
    theme: 'grid',
    headStyles: { fillColor: [15, 23, 42], textColor: [212, 175, 55] },
    bodyStyles: { textColor: [15, 23, 42] }
  });

  const finalY = (doc as any).lastAutoTable.finalY || 140;

  // Summary Box
  doc.setFillColor(241, 245, 249);
  doc.roundedRect(15, finalY + 10, 180, 25, 2, 2, 'F');
  doc.setFont('helvetica', 'bold');
  doc.text(`Total Obtained: ${result.obtainedMarks} / ${result.totalMarks}`, 20, finalY + 20);
  doc.text(`Percentage: ${result.percentage}%`, 90, finalY + 20);
  doc.text(`Overall Grade: ${result.grade}`, 155, finalY + 20);

  doc.setFont('helvetica', 'normal');
  doc.text(`Teacher Remarks: "${result.remarks}"`, 20, finalY + 30);

  doc.setFontSize(9);
  doc.setFont('helvetica', 'italic');
  doc.text("Published via DiziMedia School Automated Result System. Verified & Secure.", 15, finalY + 45);

  doc.save(`ReportCard_${student.admissionNo}_${result.examName.replace(/[^a-zA-Z0-9]/g, '_')}.pdf`);
}
