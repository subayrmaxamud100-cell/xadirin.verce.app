import React, { useState, useMemo } from 'react';
import { GraduationCap, Users, Calendar, Download, Save, Plus, X } from 'lucide-react';
import { faculties, semesters, allCourses, mockStudents } from './data';
import { Student } from './types';

export default function App() {
  const [faculty, setFaculty] = useState("");
  const [semester, setSemester] = useState("");
  const [course, setCourse] = useState("");
  const [date, setDate] = useState("2026-05-07");
  const [students, setStudents] = useState<Student[]>(mockStudents);
  
  // Add Student Modal State
  const [isAddStudentOpen, setIsAddStudentOpen] = useState(false);
  const [newStudentId, setNewStudentId] = useState("");
  const [newStudentName, setNewStudentName] = useState("");

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentId || !newStudentName) return;
    
    setStudents([...students, { id: newStudentId, name: newStudentName }]);
    setIsAddStudentOpen(false);
    setNewStudentId("");
    setNewStudentName("");
  };

  const filteredCourses = useMemo(() => {
    return allCourses.filter(c => c.faculty === faculty && c.semester === semester);
  }, [faculty, semester]);

  // Reset course when faculty or semester changes
  React.useEffect(() => {
    setCourse("");
  }, [faculty, semester]);

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans">
      {/* Header */}
      <header className="flex items-center justify-between bg-[#9b1b1b] text-white h-16 shadow-md">
        <div className="flex items-center h-full">
          <div className="flex items-center justify-center w-16 h-full bg-[#ef4444]">
            <GraduationCap size={28} />
          </div>
          <h1 className="ml-4 text-[1.15rem] font-bold tracking-wide">ATTENDANCE MANAGER</h1>
        </div>
        <div className="flex items-center mr-4 gap-3">
          <div className="text-right">
            <div className="font-semibold text-[13px]">Eng Said Abdihakim</div>
            <div className="text-[11px] text-red-200">Software Engineering</div>
          </div>
          <div className="flex items-center justify-center w-9 h-9 rounded-full bg-[#7f1d1d] border border-red-800 font-bold text-sm shadow-inner cursor-default">
            SA
          </div>
        </div>
      </header>

      {/* Filter Bar */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 shadow-sm">
        <div className="flex items-end gap-3 flex-wrap">
          <div className="flex-1 min-w-[200px]">
            <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1 tracking-wider">Faculty</label>
            <select
              value={faculty}
              onChange={(e) => setFaculty(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-700 text-sm focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 bg-white"
            >
              <option value="">Select Faculty...</option>
              {faculties.map(f => <option key={f} value={f}>{f}</option>)}
            </select>
          </div>
          <div className="flex-1 min-w-[150px]">
            <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1 tracking-wider">Semester</label>
            <select
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-700 text-sm focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 bg-white"
            >
              <option value="">Select Semester...</option>
              {semesters.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="flex-1 min-w-[200px]">
            <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1 tracking-wider">Course</label>
            <select
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              disabled={!faculty || !semester}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-700 text-sm focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 disabled:bg-gray-50 disabled:text-gray-400 bg-white"
            >
              <option value="">Select Course...</option>
              {filteredCourses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="flex-1 min-w-[150px]">
            <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1 tracking-wider">Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-700 text-sm focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
            />
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => course ? alert(`Attendance for the selected course on ${date} has been saved successfully!`) : alert("Please select a course first.")}
              className="bg-[#f87171] hover:bg-red-400 text-white font-medium px-4 py-2 rounded-md text-sm transition-colors shadow-sm cursor-pointer"
            >
              Save Attendance
            </button>
            <button 
              onClick={() => setIsAddStudentOpen(true)}
              className="p-2 border border-gray-300 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors bg-white shadow-sm cursor-pointer" 
              title="Add New"
            >
              <Plus size={18} strokeWidth={2} />
            </button>
            <button 
              onClick={() => {
                const dateInput = document.querySelector('input[type="date"]') as HTMLInputElement;
                if (dateInput) {
                  if ('showPicker' in HTMLInputElement.prototype) {
                    dateInput.showPicker();
                  } else {
                    dateInput.focus();
                  }
                }
              }}
              className="p-2 border border-gray-300 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors bg-white shadow-sm cursor-pointer" 
              title="Calendar"
            >
              <Calendar size={18} strokeWidth={2} />
            </button>
            <button 
              onClick={() => course ? alert("Downloading attendance report...") : alert("Please select a course to download attendance.")}
              className="p-2 border border-gray-300 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors bg-white shadow-sm cursor-pointer" 
              title="Download"
            >
              <Download size={18} strokeWidth={2} />
            </button>
            <button 
              onClick={() => alert("Data saved successfully.")}
              className="p-2 border border-gray-300 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors bg-white shadow-sm cursor-pointer" 
              title="Save File"
            >
              <Save size={18} strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="p-4">
        <div className="bg-white border border-gray-300 rounded-xl shadow-sm min-h-[70vh] flex flex-col overflow-hidden">
          {course ? (
            <AttendanceTable courseId={course} students={students} />
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center text-[#64748b] p-8">
              <Users size={64} className="mx-auto mb-4 text-[#cbd5e1] stroke-[1.5]" />
              <h2 className="text-[#334155] text-xl font-bold mb-2 tracking-tight">No Course Selected</h2>
              <p className="text-sm text-slate-500">Please select a faculty, semester and course to manage attendance.</p>
            </div>
          )}
        </div>
      </div>

      {/* Add Student Modal */}
      {isAddStudentOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
              <h3 className="text-lg font-bold text-slate-800">Add New Student</h3>
              <button 
                onClick={() => setIsAddStudentOpen(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleAddStudent} className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Student ID</label>
                  <input
                    type="text"
                    required
                    value={newStudentId}
                    onChange={(e) => setNewStudentId(e.target.value)}
                    placeholder="e.g. STD2023011"
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-700 text-sm focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Student Name</label>
                  <input
                    type="text"
                    required
                    value={newStudentName}
                    onChange={(e) => setNewStudentName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-700 text-sm focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
                  />
                </div>
              </div>
              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddStudentOpen(false)}
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 text-sm font-medium transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#f87171] hover:bg-red-400 text-white rounded-md text-sm font-medium transition-colors cursor-pointer"
                >
                  Save Student
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function AttendanceTable({ courseId, students }: { courseId: string; students: Student[] }) {
  // In a real application, we would fetch students based on the courseId here.
  return (
    <div className="flex flex-col h-full">
      <div className="px-6 py-5 border-b border-gray-200 flex justify-between items-center bg-gray-50/50">
        <h2 className="text-lg font-bold text-slate-800 tracking-tight">Student List</h2>
        <span className="text-xs font-semibold text-slate-600 bg-white border border-gray-200 px-3 py-1 rounded-full shadow-sm">
          Total Students: {students.length}
        </span>
      </div>
      <div className="flex-1 overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-white">
            <tr>
              <th className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">ID</th>
              <th className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Student Name</th>
              <th className="px-6 py-4 text-center text-[11px] font-bold text-slate-500 uppercase tracking-wider">Present</th>
              <th className="px-6 py-4 text-center text-[11px] font-bold text-slate-500 uppercase tracking-wider">Absent</th>
              <th className="px-6 py-4 text-center text-[11px] font-bold text-slate-500 uppercase tracking-wider">Late</th>
              <th className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Remarks</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {students.map((student) => (
              <tr key={student.id} className="hover:bg-slate-50 transition-colors duration-150">
                <td className="px-6 py-3.5 whitespace-nowrap text-sm text-slate-500 font-medium">{student.id}</td>
                <td className="px-6 py-3.5 whitespace-nowrap text-sm font-bold text-slate-800">{student.name}</td>
                <td className="px-6 py-3.5 whitespace-nowrap text-center">
                  <input type="radio" name={`status-${student.id}`} defaultChecked className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 cursor-pointer" />
                </td>
                <td className="px-6 py-3.5 whitespace-nowrap text-center">
                  <input type="radio" name={`status-${student.id}`} className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 cursor-pointer" />
                </td>
                <td className="px-6 py-3.5 whitespace-nowrap text-center">
                  <input type="radio" name={`status-${student.id}`} className="h-4 w-4 text-yellow-500 focus:ring-yellow-500 border-gray-300 cursor-pointer" />
                </td>
                <td className="px-6 py-3.5 whitespace-nowrap text-sm text-gray-500">
                  <input 
                    type="text" 
                    className="border border-gray-300 rounded-md px-3 py-1.5 w-full text-sm focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-shadow placeholder-gray-400" 
                    placeholder="Add remark..." 
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
