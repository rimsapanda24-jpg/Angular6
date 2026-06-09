import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // <-- Forms validation ke liye zaroori hai
import { StudentService, Student } from '../student';

@Component({
  selector: 'app-student-crud',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-crud.html',
  styleUrl: './student-crud.css'
})
export class StudentCrudComponent {
  private studentService = inject(StudentService);
  
  // Service se reactive signals data lena
  students = this.studentService.getStudents();

  isEditMode = false;
  currentStudent: Partial<Student> = {};

  // Form submit hone par save ya update handle karna
  saveStudent(form: any) {
    if (this.isEditMode) {
      this.studentService.updateStudent(this.currentStudent as Student);
    } else {
      this.studentService.addStudent({
        name: this.currentStudent.name!,
        email: this.currentStudent.email!,
        course: this.currentStudent.course!
      });
    }
    this.resetForm(form);
  }

  // Edit button click karne par form mein data barna
  editStudent(student: Student) {
    this.isEditMode = true;
    this.currentStudent = { ...student }; // Copying object to avoid direct mutation
  }

  // Delete handle karna
  deleteStudent(id: number) {
    if(confirm('Kya aap is student ka record delete karna chahte hain?')) {
      this.studentService.deleteStudent(id);
    }
  }

  // Form reset karna
  resetForm(form: any) {
    this.isEditMode = false;
    this.currentStudent = {};
    form.resetForm();
  }
}