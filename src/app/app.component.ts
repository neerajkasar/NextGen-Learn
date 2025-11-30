import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  searchQuery: string = '';
  
  featuredCourses = [
    { title: 'Modern Angular', tag: 'Framework', color: 'angular-gradient' },
    { title: 'Node & Express', tag: 'Backend', color: 'node-gradient' },
    { title: 'MongoDB Mastery', tag: 'Database', color: 'mongo-gradient' },
    { title: 'System Design', tag: 'Architecture', color: 'design-gradient' }
  ];
}
