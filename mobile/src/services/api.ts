import { Student, CreateStudentInput } from '../types';
import { mockStudents } from '../constants/mockData';

// API Base URL - Configured to server IP or localhost fallback
let API_BASE_URL = 'http://192.168.1.10:3000';

export const setApiBaseUrl = (url: string) => {
  API_BASE_URL = url.replace(/\/$/, '');
};

export const getApiBaseUrl = () => API_BASE_URL;

// Local cache store for offline mode/fallback
let localStudentsStore: Student[] = [...mockStudents];

export const studentApi = {
  // GET /api/students
  async getStudents(): Promise<Student[]> {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 4000);

      const response = await fetch(`${API_BASE_URL}/api/students`, {
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
      });
      clearTimeout(timeoutId);

      if (response.ok) {
        const data = await response.json();
        if (Array.isArray(data)) {
          localStudentsStore = data;
          return data;
        }
      }
    } catch (err) {
      console.warn('API getStudents request failed/timed out, using fallback cache:', err);
    }
    return localStudentsStore;
  },

  // GET /api/students/:id
  async getStudentById(id: string): Promise<Student | null> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/students/${id}`);
      if (response.ok) {
        return await response.json();
      }
    } catch (err) {
      console.warn(`API getStudentById(${id}) failed, checking local store:`, err);
    }
    return localStudentsStore.find(s => s.id === id) || null;
  },

  // POST /api/students
  async createStudent(input: CreateStudentInput): Promise<Student> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/students`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      });
      if (response.ok) {
        const newStudent = await response.json();
        localStudentsStore = [newStudent, ...localStudentsStore];
        return newStudent;
      }
    } catch (err) {
      console.warn('API createStudent failed, storing locally:', err);
    }

    // Fallback local creation
    const fallbackStudent: Student = {
      id: `std-${Date.now()}`,
      name: input.name,
      email: input.email,
      department: input.department,
      year: input.year,
      cgpa: input.cgpa ?? null,
      createdAt: new Date().toISOString(),
    };
    localStudentsStore = [fallbackStudent, ...localStudentsStore];
    return fallbackStudent;
  },

  // PUT /api/students/:id
  async updateStudent(id: string, input: Partial<CreateStudentInput>): Promise<Student> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/students/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      });
      if (response.ok) {
        const updated = await response.json();
        localStudentsStore = localStudentsStore.map(s => (s.id === id ? updated : s));
        return updated;
      }
    } catch (err) {
      console.warn(`API updateStudent(${id}) failed, updating locally:`, err);
    }

    // Fallback local update
    localStudentsStore = localStudentsStore.map(s => {
      if (s.id === id) {
        return {
          ...s,
          ...input,
          cgpa: input.cgpa !== undefined ? input.cgpa : s.cgpa,
          updatedAt: new Date().toISOString(),
        };
      }
      return s;
    });
    return localStudentsStore.find(s => s.id === id)!;
  },

  // DELETE /api/students/:id
  async deleteStudent(id: string): Promise<boolean> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/students/${id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        localStudentsStore = localStudentsStore.filter(s => s.id !== id);
        return true;
      }
    } catch (err) {
      console.warn(`API deleteStudent(${id}) failed, removing locally:`, err);
    }

    localStudentsStore = localStudentsStore.filter(s => s.id !== id);
    return true;
  },
};
