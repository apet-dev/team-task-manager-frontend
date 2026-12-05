import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task, TaskPayload } from '../models/task';
import { TaskService } from './task.service';
// , CreateTask, CreateTaskPayload, UpdateTask, UpdateTaskPayload

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [ FormsModule ],
  templateUrl: './task.component.html',
  styleUrl: './task.component.css'
})
export class TaskComponent implements OnInit {
  constructor() {
    console.log('TaskComponent start:');
  }
private readonly taskService = inject(TaskService);

tasks: Task[] = [];
loading = false;
error = '';
editingId: number | null = null;
form: TaskPayload = this.emptyForm();

ngOnInit(): void {
  console.log('ngOnInit loadTasks:');
  this.loadTasks();
}

loadTasks(): void {
  console.log('loadTasks:');
  this.loading = true;
  console.log('loadTasks:', this.loading);
  this.error = '';

  this.taskService.list().subscribe({
      next: (tasks) => {
      console.log('Tasks loaded:', tasks);
      this.tasks = tasks;
      this.loading = false;
},
  error: (err) => {
  this.error = 'Could not load tasks. Check that the API is running.';
  console.error('Task API error details:', {
      status: err.status,
      message: err.message,
      url: err.url,
      error: err.error,
    });
  console.log('error:', this.error );
  this.loading = false;
  },
  });
}

// saveTask(): void {
//  const payload: CreateTaskPayload = {
//    title: this.form.title.trim(),
//    description: this.form.description?.trim() || '',
//    status: this.form.status,
//  };
//
//  const request = this.editingId === null
//    ? this.taskService.create(payload)
//    : this.taskService.update(this.editingId, payload);
//
//  request.subscribe({
//    next: () => {
//      this.cancelEdit();
//      this.loadTasks();
//    },
//    error: () => {
//      this.error = 'Could not save the task.';
//    },
//  });
// }

// editTask(task: UpdateTask): void {
//   this.editingId = task.id;
//   this.form = {
//    title: task.title,
//    description: task.description ?? '',
//    priority: task.priority,
//    deadline: task.deadline,
//    assignee: task.assignee,
//    createdBy: task.createdBy,
//   };
// }

removeTask(id: number): void {
  if (!confirm('Delete this task?')) return;

  this.taskService.delete(id).subscribe({
   next: () => this.loadTasks(),
   error: () => {
     this.error = 'Could not delete the task.';
   },
  });
}

cancelEdit(): void {
  this.editingId = null;
  this.form = this.emptyForm();
}

private emptyForm(): TaskPayload {
  return { title: '', description: '', priority: '', deadline: '', status:' ', assignee: '', createdBy: '', createdAt: '', updatedAt: '' };
}

}
