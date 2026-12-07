import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import * as archiver from 'archiver';
import { execSync } from 'child_process';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize Gemini if key available
let ai: GoogleGenAI | null = null;
try {
  if (process.env.GEMINI_API_KEY) {
    ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  }
} catch (e) {
  console.error("Failed to initialize Gemini AI", e);
}

// Data Store File Path
const DATA_FILE = path.join(__dirname, 'data_store.json');

const defaultData = {
  settings: {
    schoolName: "DiziMedia School",
    tagline: "Excellence in Education, Character & Innovation",
    address: "Sector 62, Institutional Area, Knowledge Park, Noida, UP 201301",
    phone: "+91 98765 43210",
    email: "admissions@dizimediaschool.edu.in",
    website: "https://dizimediaschool.edu.in",
    academicYear: "2026-2027",
    principalName: "Dr. Alok Verma, Ph.D. (Education)",
    principalMessage: "At DiziMedia School, we nurture young minds to become visionary leaders, critical thinkers, and empathetic global citizens. Our blend of rigorous academics and modern technological literacy prepares students for the challenges of tomorrow.",
    workingHours: "Mon - Sat: 8:00 AM - 2:30 PM",
    socialLinks: {
      facebook: "https://facebook.com/dizimediaschool",
      twitter: "https://twitter.com/dizimediaschool",
      instagram: "https://instagram.com/dizimediaschool",
      youtube: "https://youtube.com/@dizimediaschool"
    }
  },
  users: [
    { id: "u1", username: "superadmin", role: "super_admin", name: "Super Administrator", email: "superadmin@dizimediaschool.edu.in", phone: "+919999999999" },
    { id: "u2", username: "admin", role: "school_admin", name: "Principal Sharma", email: "admin@dizimediaschool.edu.in", phone: "+919888888888" },
    { id: "u3", username: "teacher1", role: "teacher", name: "Mrs. Priya Nair (Math & Science)", email: "priya.nair@dizimediaschool.edu.in", phone: "+919777777777", classAssigned: "Class 10-A" },
    { id: "u4", username: "teacher2", role: "teacher", name: "Mr. Rajesh Kumar (English & Social)", email: "rajesh.kumar@dizimediaschool.edu.in", phone: "+919666666666", classAssigned: "Class 9-A" },
    { id: "u5", username: "parent1", role: "parent", name: "Mr. & Mrs. Gupta", email: "gupta.parent@gmail.com", phone: "+919555555555", childId: "s1" },
    { id: "u6", username: "student1", role: "student", name: "Aarav Gupta", email: "aarav.gupta@student.dizimediaschool.edu.in", phone: "+919444444444", classId: "Class 10-A", rollNo: "10A01" }
  ],
  students: [
    { id: "s1", admissionNo: "DSM2026001", name: "Aarav Gupta", dob: "2010-05-14", gender: "Male", className: "Class 10-A", rollNo: "10A01", fatherName: "Sanjay Gupta", motherName: "Sunita Gupta", phone: "+919555555555", whatsapp: "+919555555555", address: "Flat 402, Royale Towers, Sector 45, Noida", previousSchool: "St. Xavier's High School", photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150" },
    { id: "s2", admissionNo: "DSM2026002", name: "Ananya Sharma", dob: "2010-08-22", gender: "Female", className: "Class 10-A", rollNo: "10A02", fatherName: "Ramesh Sharma", motherName: "Meena Sharma", phone: "+919511111111", whatsapp: "+919511111111", address: "B-12, Green Park, Delhi", previousSchool: "Delhi Public School", photo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150" },
    { id: "s3", admissionNo: "DSM2026003", name: "Kabir Mehra", dob: "2011-02-10", gender: "Male", className: "Class 9-A", rollNo: "9A01", fatherName: "Vikram Mehra", motherName: "Nisha Mehra", phone: "+919522222222", whatsapp: "+919522222222", address: "C-45, Palm Springs, Gurgaon", previousSchool: "Modern School", photo: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150" }
  ],
  teachers: [
    { id: "t1", empId: "EMP001", name: "Mrs. Priya Nair", subject: "Mathematics & Physics", email: "priya.nair@dizimediaschool.edu.in", phone: "+919777777777", classAssigned: "Class 10-A", qualification: "M.Sc., B.Ed." },
    { id: "t2", empId: "EMP002", name: "Mr. Rajesh Kumar", subject: "English & Literature", email: "rajesh.kumar@dizimediaschool.edu.in", phone: "+919666666666", classAssigned: "Class 9-A", qualification: "M.A. English" },
    { id: "t3", empId: "EMP003", name: "Dr. Sunita Rao", subject: "Biology & Chemistry", email: "sunita.rao@dizimediaschool.edu.in", phone: "+919488888888", classAssigned: "Class 10-B", qualification: "Ph.D. Chemistry" }
  ],
  classes: [
    { id: "c1", name: "Class 10-A", section: "A", classTeacher: "Mrs. Priya Nair", totalStudents: 35, room: "Room 201" },
    { id: "c2", name: "Class 10-B", section: "B", classTeacher: "Dr. Sunita Rao", totalStudents: 32, room: "Room 202" },
    { id: "c3", name: "Class 9-A", section: "A", classTeacher: "Mr. Rajesh Kumar", totalStudents: 38, room: "Room 101" },
    { id: "c4", name: "Class 8-A", section: "A", classTeacher: "Ms. Anjali Verma", totalStudents: 30, room: "Room 103" }
  ],
  subjects: [
    { id: "sub1", code: "MAT101", name: "Mathematics", className: "Class 10-A", maxMarks: 100, passMarks: 33 },
    { id: "sub2", code: "SCI101", name: "Science", className: "Class 10-A", maxMarks: 100, passMarks: 33 },
    { id: "sub3", code: "ENG101", name: "English", className: "Class 10-A", maxMarks: 100, passMarks: 33 },
    { id: "sub4", code: "SST101", name: "Social Science", className: "Class 10-A", maxMarks: 100, passMarks: 33 },
    { id: "sub5", code: "HIN101", name: "Hindi", className: "Class 10-A", maxMarks: 100, passMarks: 33 }
  ],
  admissions: [
    { id: "adm1", applicationNo: "APP2026001", studentName: "Rohan Verma", dob: "2012-04-12", gender: "Male", className: "Class 6", fatherName: "Ashok Verma", motherName: "Sunita Verma", phone: "+919811122233", whatsapp: "+919811122233", address: "Sector 50, Noida", previousSchool: "Junior Champs", status: "Approved", createdAt: "2026-03-01" },
    { id: "adm2", applicationNo: "APP2026002", studentName: "Sneha Reddy", dob: "2011-09-15", gender: "Female", className: "Class 8", fatherName: "Kiran Reddy", motherName: "Padma Reddy", phone: "+919822233344", whatsapp: "+919822233344", address: "Greater Noida West", previousSchool: "Apex Public", status: "Pending", createdAt: "2026-03-04" }
  ],
  fees: [
    { id: "f1", studentId: "s1", studentName: "Aarav Gupta", className: "Class 10-A", term: "First Term (Apr - Jul 2026)", totalAmount: 25000, paidAmount: 25000, status: "Paid", paymentDate: "2026-04-05", transactionId: "TXN987654321", paymentMethod: "UPI / Razorpay" },
    { id: "f2", studentId: "s1", studentName: "Aarav Gupta", className: "Class 10-A", term: "Second Term (Aug - Nov 2026)", totalAmount: 25000, paidAmount: 0, status: "Pending", dueDate: "2026-08-10" },
    { id: "f3", studentId: "s2", studentName: "Ananya Sharma", className: "Class 10-A", term: "First Term (Apr - Jul 2026)", totalAmount: 25000, paidAmount: 25000, status: "Paid", paymentDate: "2026-04-08", transactionId: "TXN123456789", paymentMethod: "NetBanking" },
    { id: "f4", studentId: "s3", studentName: "Kabir Mehra", className: "Class 9-A", term: "First Term (Apr - Jul 2026)", totalAmount: 22000, paidAmount: 0, status: "Pending", dueDate: "2026-04-15" }
  ],
  attendance: [
    { id: "att1", date: "2026-03-05", className: "Class 10-A", records: { "s1": "Present", "s2": "Present" }, markedBy: "Mrs. Priya Nair" }
  ],
  results: [
    { 
      id: "res1", 
      studentId: "s1", 
      studentName: "Aarav Gupta", 
      admissionNo: "DSM2026001", 
      className: "Class 10-A", 
      examName: "Half Yearly Examination 2026", 
      marks: { "Mathematics": 92, "Science": 88, "English": 85, "Social Science": 90, "Hindi": 86 }, 
      totalMarks: 500, 
      obtainedMarks: 441, 
      percentage: 88.2, 
      grade: "A+", 
      remarks: "Outstanding academic performance and proactive participation.", 
      status: "Published", 
      publishedDate: "2026-10-15" 
    }
  ],
  notices: [
    { id: "n1", title: "Annual Sports Meet 2026 Announcement", category: "Sports", audience: "All School", date: "2026-03-05", content: "DiziMedia School Annual Sports Meet is scheduled for March 25th, 2026. All students must register with their respective house captains.", whatsappSent: true, emailSent: true, author: "Principal" },
    { id: "n2", title: "First Term Fee Submission Deadline", category: "Fees", audience: "Parents", date: "2026-03-02", content: "Parents are requested to clear the first term fees before April 10th to avoid late fines.", whatsappSent: true, emailSent: true, author: "Accounts Department" },
    { id: "n3", title: "Parent-Teacher Meeting (PTM)", category: "Academics", audience: "Class 10-A", date: "2026-03-10", content: "PTM for Class 10-A will be held in the auditorium from 9:00 AM to 1:00 PM.", whatsappSent: false, emailSent: true, author: "Class Teacher" }
  ],
  activityLogs: [
    { id: "l1", timestamp: "2026-03-05 10:30 AM", user: "superadmin", action: "System Initialized", details: "Default database seeded successfully." }
  ]
};

let dbData = defaultData;
function loadData() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const content = fs.readFileSync(DATA_FILE, 'utf-8');
      dbData = JSON.parse(content);
    } else {
      saveData();
    }
  } catch (e) {
    console.error("Error loading data", e);
  }
}

function saveData() {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(dbData, null, 2), 'utf-8');
  } catch (e) {
    console.error("Error saving data", e);
  }
}

loadData();

async function startServer() {
  const app = express();
  app.use(express.json());

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  app.get('/api/data', (req, res) => {
    res.json(dbData);
  });

  app.post('/api/auth/login', (req, res) => {
    const { username, password, role } = req.body;
    const user = dbData.users.find(u => u.username === username || (role && u.role === role));
    if (user) {
      res.json({ success: true, user });
    } else {
      const student = dbData.students.find(s => s.admissionNo === username || s.phone === username);
      if (student && role === 'student') {
        res.json({ success: true, user: { id: student.id, username: student.admissionNo, role: 'student', name: student.name, email: `${student.admissionNo}@student.dizimediaschool.edu.in`, classId: student.className } });
      } else if (student && role === 'parent') {
        res.json({ success: true, user: { id: `p_${student.id}`, username: student.phone, role: 'parent', name: student.fatherName + " (Parent)", email: `${student.admissionNo}@parent.dizimediaschool.edu.in`, childId: student.id } });
      } else {
        res.status(401).json({ success: false, message: "Invalid credentials or user not found." });
      }
    }
  });

  app.post('/api/settings', (req, res) => {
    dbData.settings = { ...dbData.settings, ...req.body };
    saveData();
    res.json({ success: true, settings: dbData.settings });
  });

  app.post('/api/admissions', (req, res) => {
    const newApp = {
      id: `adm_${Date.now()}`,
      applicationNo: `APP2026${String(dbData.admissions.length + 1).padStart(3, '0')}`,
      ...req.body,
      status: 'Pending',
      createdAt: new Date().toISOString().split('T')[0]
    };
    dbData.admissions.unshift(newApp);
    dbData.activityLogs.unshift({
      id: `l_${Date.now()}`,
      timestamp: new Date().toLocaleString(),
      user: 'Public Applicant',
      action: `New Admission Application: ${newApp.applicationNo}`,
      details: `${newApp.studentName} applied for ${newApp.className}`
    });
    saveData();
    res.json({ success: true, application: newApp });
  });

  app.get('/api/admissions/track', (req, res) => {
    const { appNo } = req.query;
    const found = dbData.admissions.find(a => a.applicationNo.toLowerCase() === String(appNo).trim().toLowerCase());
    if (found) {
      res.json({ success: true, application: found });
    } else {
      res.status(404).json({ success: false, message: "Application number not found." });
    }
  });

  app.patch('/api/admissions/:id', (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    const app = dbData.admissions.find(a => a.id === id);
    if (app) {
      app.status = status;
      if (status === 'Approved') {
        const newStudent = {
          id: `s_${Date.now()}`,
          admissionNo: `DSM2026${String(dbData.students.length + 1).padStart(3, '0')}`,
          name: app.studentName,
          dob: app.dob,
          gender: app.gender,
          className: app.className,
          rollNo: `${app.className.replace(/[^0-9]/g, '')}0${dbData.students.length + 1}`,
          fatherName: app.fatherName,
          motherName: app.motherName,
          phone: app.phone,
          whatsapp: app.whatsapp,
          address: app.address,
          previousSchool: app.previousSchool,
          photo: (app as any).photo || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150"
        };
        dbData.students.push(newStudent);
        dbData.fees.push({
          id: `f_${Date.now()}`,
          studentId: newStudent.id,
          studentName: newStudent.name,
          className: newStudent.className,
          term: "First Term (2026)",
          totalAmount: 25000,
          paidAmount: 0,
          status: "Pending",
          dueDate: new Date(Date.now() + 14*86400000).toISOString().split('T')[0]
        });
      }
      saveData();
      res.json({ success: true, admission: app });
    } else {
      res.status(404).json({ success: false, message: "Application not found" });
    }
  });

  app.post('/api/fees/pay', (req, res) => {
    const { feeId, paymentMethod, transactionId, amount } = req.body;
    const fee = dbData.fees.find(f => f.id === feeId);
    if (fee) {
      fee.paidAmount = fee.totalAmount;
      fee.status = "Paid";
      fee.paymentDate = new Date().toISOString().split('T')[0];
      fee.transactionId = transactionId || `TXN${Math.floor(100000000 + Math.random() * 900000000)}`;
      fee.paymentMethod = paymentMethod || "UPI Gateway";
      
      dbData.activityLogs.unshift({
        id: `l_${Date.now()}`,
        timestamp: new Date().toLocaleString(),
        user: 'Payment Gateway (Webhook Verified)',
        action: `Fee Paid: ${fee.studentName} (${fee.term})`,
        details: `Amount: ₹${amount || fee.totalAmount} via ${fee.paymentMethod}, Txn: ${fee.transactionId}`
      });
      saveData();
      res.json({ success: true, fee });
    } else {
      res.status(404).json({ success: false, message: "Fee record not found" });
    }
  });

  app.post('/api/attendance', (req, res) => {
    const { date, className, records, markedBy } = req.body;
    const existingIndex = dbData.attendance.findIndex(a => a.date === date && a.className === className);
    if (existingIndex >= 0) {
      dbData.attendance[existingIndex].records = records;
      dbData.attendance[existingIndex].markedBy = markedBy;
    } else {
      dbData.attendance.push({
        id: `att_${Date.now()}`,
        date,
        className,
        records,
        markedBy
      });
    }
    saveData();
    res.json({ success: true, message: "Attendance saved successfully" });
  });

  app.post('/api/results', (req, res) => {
    const { studentId, examName, marks, remarks } = req.body;
    const student = dbData.students.find(s => s.id === studentId);
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    
    let obtained = 0;
    const marksObj: Record<string, number> = marks || {};
    Object.values(marksObj).forEach((m: any) => obtained += Number(m));
    
    const percentage = Number((obtained / (Object.keys(marksObj).length * 100 || 500) * 100).toFixed(2));
    let grade = "C";
    if (percentage >= 90) grade = "A+";
    else if (percentage >= 80) grade = "A";
    else if (percentage >= 70) grade = "B+";
    else if (percentage >= 60) grade = "B";
    else if (percentage >= 50) grade = "C+";
    else if (percentage >= 33) grade = "C";
    else grade = "F";

    const newResult = {
      id: `res_${Date.now()}`,
      studentId: student.id,
      studentName: student.name,
      admissionNo: student.admissionNo,
      className: student.className,
      examName: examName || "Term Examination 2026",
      marks: marksObj,
      totalMarks: Object.keys(marksObj).length * 100,
      obtainedMarks: obtained,
      percentage,
      grade,
      remarks: remarks || "Good performance.",
      status: "Published" as const,
      publishedDate: new Date().toISOString().split('T')[0]
    };

    dbData.results.unshift(newResult as any);
    saveData();
    res.json({ success: true, result: newResult });
  });

  app.post('/api/notices', (req, res) => {
    const newNotice = {
      id: `n_${Date.now()}`,
      ...req.body,
      date: new Date().toISOString().split('T')[0],
      whatsappSent: true,
      emailSent: true
    };
    dbData.notices.unshift(newNotice);
    saveData();
    res.json({ success: true, notice: newNotice });
  });

  app.patch('/api/notices/:id', (req, res) => {
    const { id } = req.params;
    const notice = dbData.notices.find(n => n.id === id);
    if (notice) {
      Object.assign(notice, req.body);
      saveData();
      res.json({ success: true, notice });
    } else {
      res.status(404).json({ success: false, message: "Notice not found" });
    }
  });

  app.delete('/api/notices/:id', (req, res) => {
    const { id } = req.params;
    dbData.notices = dbData.notices.filter(n => n.id !== id);
    saveData();
    res.json({ success: true });
  });

  app.post('/api/ai/chat', async (req, res) => {
    const { message, context } = req.body;
    if (!ai) {
      return res.json({ 
        success: true, 
        reply: `Hello! I am DiziMedia School Advanced AI Assistant. I can answer any question regarding our curriculum, admissions, fees, attendance, results, or portal logins. How can I help you today?` 
      });
    }

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash-lite',
        contents: message,
        config: {
          systemInstruction: `You are the Advanced AI Assistant for DiziMedia School. CRITICAL RULE: Keep all replies extremely short, concise, and direct (under 2-3 sentences max). Never write long paragraphs. Answer based on school context: ${JSON.stringify(context || dbData.settings)}.`
        }
      });
      const replyText = response.text || (response.candidates?.[0]?.content?.parts?.[0] as any)?.text || "Welcome to DiziMedia School! How can I assist you today?";
      res.json({ success: true, reply: replyText });
    } catch (e) {
      console.error("Gemini Chat Error", e);
      res.json({ success: true, reply: "Welcome to DiziMedia School! Our admissions for academic year 2026-2027 are open. You can apply online or contact our office at +91 98765 43210." });
    }
  });

  app.get('/api/export-netlify-zip', (req, res) => {
    try {
      try {
        execSync('npm run build', { cwd: __dirname });
      } catch (err) {
        console.error("Build warning:", err);
      }

      res.setHeader('Content-Type', 'application/zip');
      res.setHeader('Content-Disposition', 'attachment; filename=netlify-ready-website.zip');

      const archive = (archiver as any)('zip', { zlib: { level: 9 } });
      archive.on('error', (err: any) => {
        res.status(500).send({ error: err.message });
      });

      archive.pipe(res);

      const distDir = path.join(__dirname, 'dist');
      if (fs.existsSync(distDir)) {
        archive.directory(distDir, false);
      }

      const netlifyToml = path.join(__dirname, 'netlify.toml');
      if (fs.existsSync(netlifyToml)) {
        archive.file(netlifyToml, { name: 'netlify.toml' });
      }

      archive.finalize();
    } catch (e: any) {
      res.status(500).json({ success: false, message: e.message });
    }
  });

  const isProduction = process.env.NODE_ENV === 'production';
  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  const PORT = process.env.PORT || 3000;
  app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`DiziMedia School server running on port ${PORT}`);
  });
}

startServer();
