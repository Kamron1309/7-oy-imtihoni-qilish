export interface LoginFormType {
  email: string;
  password: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'teacher';
  phone?: string;
  status: 'active' | 'inactive';
  createdAt: string;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  groupId: string;
  courseId: string;
  status: 'active' | 'inactive' | 'completed';
  joinedAt: string;
}

export interface Group {
  id: string;
  name: string;
  courseId: string;
  teacherId: string;
  studentCount: number;
  schedule: string;
  status: 'active' | 'completed' | 'upcoming';
}

export interface Course {
  id: string;
  name: string;
  description: string;
  duration: string;
  price: number;
  status: 'active' | 'inactive';
}

export interface Payment {
  id: string;
  studentId: string;
  amount: number;
  paymentDate: string;
  paymentType: 'cash' | 'card' | 'transfer';
  status: 'paid' | 'pending' | 'cancelled';
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}