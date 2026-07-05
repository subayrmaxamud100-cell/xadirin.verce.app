export interface Course {
  id: string;
  name: string;
  faculty: string;
  semester: string;
}

export interface Student {
  id: string;
  name: string;
}

export type AttendanceStatus = 'present' | 'absent' | 'late' | '';
