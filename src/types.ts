export interface User {
  uid: string;
  email: string;
  displayName: string;
  role: 'patient' | 'doctor' | 'admin';
  specialty?: string;
  phone?: string;
  photoURL?: string;
}

export interface Report {
  id: string;
  type: string;
  uploadedDate: string;
  status: 'In Progress' | 'Completed' | 'Canceled';
  patientName?: string;
  patientId?: string;
  paid?: boolean;
  assignedDoctorId?: string;
  assignedDoctorName?: string;
  imageUrls?: string[];
  interpretation?: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  patientEmail: string;
  scanType: string;
  date: string;
  time: string;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
  location: string;
  createdAt: any;
}

export interface Stat {
  label: string;
  value: string | number;
  icon: string;
  color: string;
}
