"use client";

import { useState, useEffect } from "react";
import DashboardLayoutShell from "@/app/dashboard-layout-shell";

interface Student {
  id: string;
  name: string;
  email: string;
  department: string;
  year: number;
  cgpa: number;
  createdAt: string;
}

interface StudentsDashboardClientProps {
  session: any;
}

export default function StudentsDashboardClient({ session }: StudentsDashboardClientProps) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    year: "",
    cgpa: "",
  });

  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  // States for Edit / Update
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
    department: "",
    year: "",
    cgpa: "",
  });

  // Action loading states
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Fetch all students from the database
  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/students");
      if (response.ok) {
        const data = await response.json();
        setStudents(data);
      } else {
        console.error("Failed to fetch students");
      }
    } catch (error) {
      console.error("Error fetching students:", error);
    } finally {
      setLoading(false);
    }
  };

  // Load students on mount
  useEffect(() => {
    fetchStudents();
  }, []);

  // Handle addition of a new student
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const response = await fetch("/api/students", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    if (response.ok) {
      alert("Student added successfully!");

      setForm({
        name: "",
        email: "",
        department: "",
        year: "",
        cgpa: "",
      });

      // Refresh student list dynamically
      fetchStudents();
    } else {
      alert("Failed to add student");
    }
  };

  // Handle editing / updating a student profile
  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingStudent) return;

    setUpdatingId(editingStudent.id);

    try {
      const response = await fetch(`/api/students/${editingStudent.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(editForm),
      });

      if (response.ok) {
        alert("Student updated successfully");
        setEditingStudent(null);
        fetchStudents();
      } else {
        alert("Failed to update student");
      }
    } catch (error) {
      console.error("Error updating student:", error);
      alert("Failed to update student");
    } finally {
      setUpdatingId(null);
    }
  };

  // Handle deleting a student profile
  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this student?")) {
      return;
    }

    setDeletingId(id);

    try {
      const response = await fetch(`/api/students/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        alert("Student deleted successfully");
        fetchStudents();
      } else {
        alert("Failed to delete student");
      }
    } catch (error) {
      console.error("Error deleting student:", error);
      alert("Failed to delete student");
    } finally {
      setDeletingId(null);
    }
  };

  // Derived dashboard metrics
  const totalStudents = students.length;
  const avgCgpa =
    totalStudents > 0
      ? students.reduce((acc, curr) => acc + (curr.cgpa || 0), 0) / totalStudents
      : 0;

  // Find the department with most students
  const getTopDept = () => {
    if (totalStudents === 0) return "N/A";
    const deptCounts: { [key: string]: number } = {};
    students.forEach((s) => {
      deptCounts[s.department] = (deptCounts[s.department] || 0) + 1;
    });
    return Object.entries(deptCounts).sort((a, b) => b[1] - a[1])[0][0];
  };

  return (
    <DashboardLayoutShell
      session={session}
      activeItem="students"
      title="Student Registry"
      subtitle="Manage, monitor, and configure registered university profiles."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full">
        
        {/* Left Side: Create Student Form (4 cols on lg) */}
        <section className="lg:col-span-4 flex flex-col gap-6">
          <div className="glass-card p-6 rounded-2xl shadow-xl">
            <div className="mb-6">
              <h3 className="text-lg font-extrabold text-white">Register Student</h3>
              <p className="text-xs text-gray-500 mt-1">Enroll a new student into the university portal.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1.5">Student Name</label>
                <input
                  type="text"
                  placeholder="Student Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full p-3 rounded-xl glass-input text-xs border border-white/[0.08] bg-white/[0.02] text-white focus:border-blue-500/50 outline-none transition-colors"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1.5">Email Address</label>
                <input
                  type="email"
                  placeholder="Email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full p-3 rounded-xl glass-input text-xs border border-white/[0.08] bg-white/[0.02] text-white focus:border-blue-500/50 outline-none transition-colors"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1.5">Department</label>
                <input
                  type="text"
                  placeholder="Department"
                  value={form.department}
                  onChange={(e) => setForm({ ...form, department: e.target.value })}
                  className="w-full p-3 rounded-xl glass-input text-xs border border-white/[0.08] bg-white/[0.02] text-white focus:border-blue-500/50 outline-none transition-colors"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1.5">Academic Year</label>
                  <input
                    type="number"
                    placeholder="Year"
                    value={form.year}
                    onChange={(e) => setForm({ ...form, year: e.target.value })}
                    className="w-full p-3 rounded-xl glass-input text-xs border border-white/[0.08] bg-white/[0.02] text-white focus:border-blue-500/50 outline-none transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1.5">Current CGPA</label>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="CGPA"
                    value={form.cgpa}
                    onChange={(e) => setForm({ ...form, cgpa: e.target.value })}
                    className="w-full p-3 rounded-xl glass-input text-xs border border-white/[0.08] bg-white/[0.02] text-white focus:border-blue-500/50 outline-none transition-colors"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-2 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-xs font-bold text-white py-3.5 px-6 rounded-xl shadow-lg shadow-blue-500/15 hover:shadow-blue-500/25 active:scale-[0.98] transition-all cursor-pointer"
              >
                Add Student
              </button>
            </form>
          </div>
        </section>

        {/* Right Side: Dashboard Directory (8 cols on lg) */}
        <section className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Dashboard Metrics Header */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="glass-card p-4 rounded-2xl flex flex-col gap-1 shadow-md">
              <span className="text-[10px] text-blue-400 font-bold uppercase tracking-wider">Total Enrollment</span>
              <h4 className="text-2xl font-extrabold text-white mt-1">{totalStudents}</h4>
              <span className="text-[10px] text-gray-500">Active student profiles</span>
            </div>
            
            <div className="glass-card p-4 rounded-2xl flex flex-col gap-1 shadow-md">
              <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">Average CGPA</span>
              <h4 className="text-2xl font-extrabold text-white mt-1">{avgCgpa > 0 ? avgCgpa.toFixed(2) : "0.00"}</h4>
              <span className="text-[10px] text-gray-500">Overall academic cohort</span>
            </div>

            <div className="glass-card p-4 rounded-2xl flex flex-col gap-1 shadow-md">
              <span className="text-[10px] text-purple-400 font-bold uppercase tracking-wider">Top Major</span>
              <h4 className="text-2xl font-extrabold text-white mt-1 truncate">{getTopDept()}</h4>
              <span className="text-[10px] text-gray-500">Highest registration volume</span>
            </div>
          </div>

          {/* Directory Table Box */}
          <div className="glass-panel rounded-2xl shadow-xl overflow-hidden flex flex-col">
            <div className="p-6 border-b border-white/[0.05] flex items-center justify-between">
              <div>
                <h3 className="text-base font-extrabold text-white">Student Directory</h3>
                <p className="text-xs text-gray-500 mt-0.5">Real-time registry of all registered university profiles.</p>
              </div>
              
              {/* Manual refresh button for high accessibility */}
              <button
                onClick={fetchStudents}
                disabled={loading}
                className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.08] hover:bg-white/[0.08] text-gray-400 hover:text-white transition-colors"
                title="Refresh Table"
              >
                <svg className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 8H18.5" />
                </svg>
              </button>
            </div>

            {loading && students.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mb-4"></div>
                <p className="text-sm text-gray-400 font-medium">Loading students...</p>
              </div>
            ) : students.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
                <div className="h-12 w-12 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-gray-400 mb-4 shadow-inner">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <h3 className="text-sm font-bold text-white">No Students Found</h3>
                <p className="text-xs text-gray-500 max-w-xs mt-1">Enrollment data is empty. Use the registration form to add student records.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b border-white/[0.06] bg-white/[0.01]">
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Name</th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Email</th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Department</th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Year</th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">CGPA</th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Created Date</th>
                      <th className="px-6 py-4 text-right text-xs font-bold text-gray-400 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.04]">
                    {students.map((student) => (
                      <tr
                        key={student.id}
                        className="hover:bg-white/[0.02] transition-colors"
                      >
                        <td className="px-6 py-4 whitespace-nowrap text-xs font-bold text-white">
                          {student.name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-xs text-gray-400 font-medium">
                          {student.email}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-xs">
                          <span className="inline-flex items-center px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/20 font-bold text-blue-400 uppercase tracking-wider text-[9px]">
                            {student.department}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-xs text-gray-300 font-semibold">
                          Year {student.year}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-xs">
                          <span
                            className={`font-bold ${
                              student.cgpa >= 3.5
                                ? "text-emerald-400"
                                : student.cgpa >= 3.0
                                ? "text-blue-400"
                                : "text-yellow-400"
                            }`}
                          >
                            {student.cgpa ? student.cgpa.toFixed(2) : "N/A"}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-xs text-gray-500 font-medium">
                          {new Date(student.createdAt).toLocaleDateString(undefined, {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-xs text-right">
                          <div className="inline-flex gap-2">
                            <button
                              onClick={() => {
                                setEditingStudent(student);
                                setEditForm({
                                  name: student.name,
                                  email: student.email,
                                  department: student.department,
                                  year: String(student.year),
                                  cgpa: student.cgpa !== null ? String(student.cgpa) : "",
                                });
                              }}
                              className="px-3 py-1.5 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 hover:text-blue-300 font-bold transition-colors cursor-pointer border border-blue-500/20"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(student.id)}
                              disabled={deletingId === student.id}
                              className="px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 font-bold transition-colors cursor-pointer border border-red-500/20 disabled:opacity-50"
                            >
                              {deletingId === student.id ? "Deleting..." : "Delete"}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            
            {/* Simple footer for context */}
            <div className="p-4 border-t border-white/[0.05] bg-white/[0.005] flex items-center justify-between text-[10px] text-gray-600 font-medium">
              <span>Showing {students.length} record(s)</span>
              <span>Apex University Database Integration</span>
            </div>
          </div>
        </section>
      </div>

      {/* Edit Student Modal Overlay */}
      {editingStudent && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel max-w-md w-full p-6 rounded-2xl shadow-2xl border border-white/[0.08] relative overflow-hidden">
            {/* Glow highlight overlay */}
            <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-gradient-to-bl from-blue-500/5 to-transparent pointer-events-none" />

            <div className="mb-6 flex justify-between items-center">
              <div>
                <h3 className="text-base font-extrabold text-white">Edit Student Details</h3>
                <p className="text-[11px] text-gray-500 mt-0.5">Modify the student profile record.</p>
              </div>
              <button
                onClick={() => setEditingStudent(null)}
                className="p-1 rounded-lg text-gray-400 hover:text-white bg-white/[0.03] border border-white/[0.08] hover:bg-white/[0.08]"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1.5">Student Name</label>
                <input
                  type="text"
                  placeholder="Student Name"
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  className="w-full p-3 rounded-xl glass-input text-xs border border-white/[0.08] bg-white/[0.02] text-white focus:border-blue-500/50 outline-none transition-colors"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1.5">Email Address</label>
                <input
                  type="email"
                  placeholder="Email"
                  value={editForm.email}
                  onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                  className="w-full p-3 rounded-xl glass-input text-xs border border-white/[0.08] bg-white/[0.02] text-white focus:border-blue-500/50 outline-none transition-colors"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1.5">Department</label>
                <input
                  type="text"
                  placeholder="Department"
                  value={editForm.department}
                  onChange={(e) => setEditForm({ ...editForm, department: e.target.value })}
                  className="w-full p-3 rounded-xl glass-input text-xs border border-white/[0.08] bg-white/[0.02] text-white focus:border-blue-500/50 outline-none transition-colors"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1.5">Academic Year</label>
                  <input
                    type="number"
                    placeholder="Year"
                    value={editForm.year}
                    onChange={(e) => setEditForm({ ...editForm, year: e.target.value })}
                    className="w-full p-3 rounded-xl glass-input text-xs border border-white/[0.08] bg-white/[0.02] text-white focus:border-blue-500/50 outline-none transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1.5">Current CGPA</label>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="CGPA"
                    value={editForm.cgpa}
                    onChange={(e) => setEditForm({ ...editForm, cgpa: e.target.value })}
                    className="w-full p-3 rounded-xl glass-input text-xs border border-white/[0.08] bg-white/[0.02] text-white focus:border-blue-500/50 outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setEditingStudent(null)}
                  className="flex-1 bg-white/[0.03] border border-white/[0.08] hover:bg-white/[0.08] text-xs font-bold text-white py-3 px-4 rounded-xl transition-all cursor-pointer text-center"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={updatingId !== null}
                  className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-xs font-bold text-white py-3 px-4 rounded-xl shadow-lg shadow-blue-500/15 hover:shadow-blue-500/25 active:scale-[0.98] transition-all cursor-pointer"
                >
                  {updatingId === editingStudent.id ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayoutShell>
  );
}
