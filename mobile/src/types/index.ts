export interface Student {
  id: string;
  name: string;
  email: string;
  department: string;
  year: number;
  cgpa?: number | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateStudentInput {
  name: string;
  email: string;
  department: string;
  year: number;
  cgpa?: number | null;
}

export interface Course {
  code: string;
  name: string;
  credits: number;
  grade: string;
  attendance: string;
  professor: string;
  email: string;
  schedule: string;
  room: string;
}

export interface AttendanceSubject {
  id: string;
  code: string;
  name: string;
  attended: number;
  total: number;
  percentage: number;
  status: 'Good' | 'Warning' | 'Critical';
}

export interface AcademicSemester {
  semester: string;
  gpa: number;
  creditsEarned: number;
  courses: Course[];
}

export interface Activity {
  id: string;
  title: string;
  description: string;
  time: string;
  type: 'academic' | 'financial' | 'attendance' | 'system';
}

export interface ScheduleItem {
  id: string;
  subjectCode: string;
  subjectName: string;
  time: string;
  room: string;
  professor: string;
  status: 'Upcoming' | 'Live' | 'Completed';
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  department: string;
  year: number;
  rollNumber: string;
  phone: string;
}

export interface AppSettings {
  isDarkMode: boolean;
  emailNotifications: boolean;
  smsNotifications: boolean;
  attendanceAlerts: boolean;
  apiUrl: string;
}
