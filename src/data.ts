import { Course, Student } from './types';

export const faculties = [
  "Software Engineering",
  "Network Engineering",
  "Nursing",
  "BBA",
  "Public Administration",
  "Human Resource Management"
];

export const semesters = Array.from({ length: 12 }, (_, i) => `Semester ${i + 1}`);

export const allCourses: Course[] = [
  // Software Engineering - Semester 1
  { id: 'se-s1-1', name: 'Introduction to Programming', faculty: 'Software Engineering', semester: 'Semester 1' },
  { id: 'se-s1-2', name: 'Calculus I', faculty: 'Software Engineering', semester: 'Semester 1' },
  { id: 'se-s1-3', name: 'Introduction to IT', faculty: 'Software Engineering', semester: 'Semester 1' },
  { id: 'se-s1-4', name: 'Physics for Engineers', faculty: 'Software Engineering', semester: 'Semester 1' },
  
  // Software Engineering - Semester 2
  { id: 'se-s2-1', name: 'Data Structures and Algorithms', faculty: 'Software Engineering', semester: 'Semester 2' },
  { id: 'se-s2-2', name: 'Database Systems', faculty: 'Software Engineering', semester: 'Semester 2' },
  { id: 'se-s2-3', name: 'Object Oriented Programming', faculty: 'Software Engineering', semester: 'Semester 2' },
  { id: 'se-s2-4', name: 'Linear Algebra', faculty: 'Software Engineering', semester: 'Semester 2' },

  // Software Engineering - Semester 3
  { id: 'se-s3-1', name: 'Web Technologies', faculty: 'Software Engineering', semester: 'Semester 3' },
  { id: 'se-s3-2', name: 'Software Engineering Principles', faculty: 'Software Engineering', semester: 'Semester 3' },
  { id: 'se-s3-3', name: 'Computer Architecture', faculty: 'Software Engineering', semester: 'Semester 3' },

  // Software Engineering - Semester 4
  { id: 'se-s4-1', name: 'Operating Systems', faculty: 'Software Engineering', semester: 'Semester 4' },
  { id: 'se-s4-2', name: 'Computer Networks', faculty: 'Software Engineering', semester: 'Semester 4' },
  { id: 'se-s4-3', name: 'UI/UX Design', faculty: 'Software Engineering', semester: 'Semester 4' },

  // Network Engineering - Semester 1
  { id: 'ne-s1-1', name: 'Introduction to Networking', faculty: 'Network Engineering', semester: 'Semester 1' },
  { id: 'ne-s1-2', name: 'IT Essentials', faculty: 'Network Engineering', semester: 'Semester 1' },
  { id: 'ne-s1-3', name: 'Calculus I', faculty: 'Network Engineering', semester: 'Semester 1' },
  
  // Network Engineering - Semester 2
  { id: 'ne-s2-1', name: 'Routing and Switching', faculty: 'Network Engineering', semester: 'Semester 2' },
  { id: 'ne-s2-2', name: 'Network Protocols', faculty: 'Network Engineering', semester: 'Semester 2' },
  { id: 'ne-s2-3', name: 'Digital Logic', faculty: 'Network Engineering', semester: 'Semester 2' },

  // Network Engineering - Semester 3
  { id: 'ne-s3-1', name: 'Advanced Routing', faculty: 'Network Engineering', semester: 'Semester 3' },
  { id: 'ne-s3-2', name: 'Linux Administration', faculty: 'Network Engineering', semester: 'Semester 3' },
  { id: 'ne-s3-3', name: 'Network Security', faculty: 'Network Engineering', semester: 'Semester 3' },

  // Network Engineering - Semester 4
  { id: 'ne-s4-1', name: 'Server Administration', faculty: 'Network Engineering', semester: 'Semester 4' },
  { id: 'ne-s4-2', name: 'Ethical Hacking', faculty: 'Network Engineering', semester: 'Semester 4' },
  { id: 'ne-s4-3', name: 'Wireless Networks', faculty: 'Network Engineering', semester: 'Semester 4' },

  // Other Faculties
  { id: 'nu-s1-1', name: 'Human Anatomy', faculty: 'Nursing', semester: 'Semester 1' },
  { id: 'bba-s1-1', name: 'Principles of Management', faculty: 'BBA', semester: 'Semester 1' },
  { id: 'pa-s1-1', name: 'Introduction to Public Admin', faculty: 'Public Administration', semester: 'Semester 1' },
  { id: 'hrm-s1-1', name: 'Fundamentals of HR', faculty: 'Human Resource Management', semester: 'Semester 1' },
];

export const mockStudents: Student[] = [
  { id: "STD2023001", name: "Ahmed Ali Jama" },
  { id: "STD2023002", name: "Aisha Hassan Farah" },
  { id: "STD2023003", name: "Mohamed Abdi Omar" },
  { id: "STD2023004", name: "Fatima Said Ibrahim" },
  { id: "STD2023005", name: "Omar Osman Nur" },
  { id: "STD2023006", name: "Khadija Yusuf Ali" },
  { id: "STD2023007", name: "Hassan Mahmud Shire" },
  { id: "STD2023008", name: "Zahra Ibrahim Musa" },
  { id: "STD2023009", name: "Abdirahman Hussein Ali" },
  { id: "STD2023010", name: "Maryan Warsame Duale" },
];
