import { Component } from '@angular/core';
import { StudentCrudComponent } from './student-crud/student-crud'; 
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentCrudComponent], 
  template: `<app-student-crud></app-student-crud>`
})
export class AppComponent {
  title = 'assignment6';
}