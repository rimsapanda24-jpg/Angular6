import { Injectable, signal } from '@angular/core';

// 1. Student Interface define karein
export interface Student {
  id: number;
  name: string;
  email: string;
  course: string;
}

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  // 2. Initial fake data ke saath Signal state banayein
  private studentsList = signal<Student[]>([
    { id: 1, name: 'Alice Smith', email: 'alice@example.com', course: 'Angular Basics' },
    { id: 2, name: 'Bob Jones', email: 'bob@example.com', course: 'UI/UX Design' }
  ]);

  // Read: Data ko component ke liye readonly banana
  getStudents() {
    return this.studentsList.asReadonly();
  }

  // Create: Naya student add karna
  addStudent(student: Omit<Student, 'id'>) {
    const newStudent = { ...student, id: Date.now() }; // Unique ID ke liye Date.now()
    this.studentsList.update(prev => [...prev, newStudent]);
  }

  // Update: Purane student ka data badalna
  updateStudent(updatedStudent: Student) {
    this.studentsList.update(prev => 
      prev.map(s => s.id === updatedStudent.id ? updatedStudent : s)
    );
  }

  // Delete: Student remove karna
  deleteStudent(id: number) {
    this.studentsList.update(prev => prev.filter(s => s.id !== id));
  }
}