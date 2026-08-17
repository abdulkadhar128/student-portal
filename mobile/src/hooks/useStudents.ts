import { useState, useEffect, useCallback } from 'react';
import { Student, CreateStudentInput } from '../types';
import { studentApi } from '../services/api';

export function useStudents() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('ALL');
  const [error, setError] = useState<string | null>(null);

  const fetchStudents = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    setError(null);

    try {
      const data = await studentApi.getStudents();
      setStudents(data);
    } catch (err) {
      setError('Failed to load students');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  const addStudent = async (input: CreateStudentInput) => {
    try {
      const created = await studentApi.createStudent(input);
      setStudents(prev => [created, ...prev]);
      return created;
    } catch (err) {
      console.error('Failed to add student:', err);
      throw err;
    }
  };

  const updateStudent = async (id: string, input: Partial<CreateStudentInput>) => {
    try {
      const updated = await studentApi.updateStudent(id, input);
      setStudents(prev => prev.map(s => (s.id === id ? updated : s)));
      return updated;
    } catch (err) {
      console.error('Failed to update student:', err);
      throw err;
    }
  };

  const deleteStudent = async (id: string) => {
    try {
      await studentApi.deleteStudent(id);
      setStudents(prev => prev.filter(s => s.id !== id));
    } catch (err) {
      console.error('Failed to delete student:', err);
      throw err;
    }
  };

  const filteredStudents = students.filter(s => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.department.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesDept =
      selectedDept === 'ALL' ||
      s.department.toLowerCase().includes(selectedDept.toLowerCase());

    return matchesSearch && matchesDept;
  });

  return {
    students: filteredStudents,
    allStudents: students,
    loading,
    refreshing,
    error,
    searchQuery,
    setSearchQuery,
    selectedDept,
    setSelectedDept,
    refresh: () => fetchStudents(true),
    addStudent,
    updateStudent,
    deleteStudent,
  };
}
