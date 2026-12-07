export interface SchoolSettings {
  schoolName: string;
  tagline: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  academicYear: string;
  principalName: string;
  principalMessage: string;
  workingHours: string;
  socialLinks: {
    facebook: string;
    twitter: string;
    instagram: string;
    youtube: string;
  };
}

export interface User {
  id: string;
  username: string;
  role: 'super_admin' | 'school_admin' | 'teacher' | 'parent' | 'student';
  name: string;
  email: string;
  phone: string;
  classAssigned?: string;
  childId?: string;
  classId?: string;
  rollNo?: string;
}

export interface Student {
  id: string;
  admissionNo: string;
  name: string;
  dob: string;
  gender: string;
  className: string;
  rollNo: string;
  fatherName: string;
  motherName: string;
  phone: string;
  whatsapp: string;
  address: string;
  previousSchool: string;
  photo: string;
}

export interface Teacher {
  id: string;
  empId: string;
  name: string;
  subject: string;
  email: string;
  phone: string;
  classAssigned: string;
  qualification: string;
}

export interface ClassInfo {
  id: string;
  name: string;
  section: string;
  classTeacher: string;
  totalStudents: number;
  room: string;
}

export interface SubjectInfo {
  id: string;
  code: string;
  name: string;
  className: string;
  maxMarks: number;
  passMarks: number;
}

export interface AdmissionApplication {
  id: string;
  applicationNo: string;
  studentName: string;
  dob: string;
  gender: string;
  className: string;
  fatherName: string;
  motherName: string;
  phone: string;
  whatsapp: string;
  address: string;
  previousSchool: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  createdAt: string;
}

export interface FeeRecord {
  id: string;
  studentId: string;
  studentName: string;
  className: string;
  term: string;
  totalAmount: number;
  paidAmount: number;
  status: 'Paid' | 'Pending' | 'Overdue';
  dueDate?: string;
  paymentDate?: string;
  transactionId?: string;
  paymentMethod?: string;
}

export interface AttendanceRecord {
  id: string;
  date: string;
  className: string;
  records: Record<string, 'Present' | 'Absent' | 'Leave'>;
  markedBy: string;
}

export interface ResultRecord {
  id: string;
  studentId: string;
  studentName: string;
  admissionNo: string;
  className: string;
  examName: string;
  marks: Record<string, number>;
  totalMarks: number;
  obtainedMarks: number;
  percentage: number;
  grade: string;
  remarks: string;
  status: 'Published' | 'Draft';
  publishedDate: string;
}

export interface NoticeRecord {
  id: string;
  title: string;
  category: string;
  audience: string;
  date: string;
  content: string;
  whatsappSent: boolean;
  emailSent: boolean;
  author: string;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  details: string;
}

export interface DBData {
  settings: SchoolSettings;
  users: User[];
  students: Student[];
  teachers: Teacher[];
  classes: ClassInfo[];
  subjects: SubjectInfo[];
  admissions: AdmissionApplication[];
  fees: FeeRecord[];
  attendance: AttendanceRecord[];
  results: ResultRecord[];
  notices: NoticeRecord[];
  activityLogs: ActivityLog[];
}
