import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task, TaskPayload } from '../models/task';
import { SaveTask, SaveTaskPayload } from '../models/save-task';
import { TaskService } from './task.service';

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

showLogin = false;
tasks: Task[] = [];
loading = false;
error = '';
popupForm = false;
createTaskForm = false;
submitted = false;
editTaskForm = false;
editingId: number | null = null;
activeForm: SaveTaskPayload = this.emptyForm();

ngOnInit(): void {
  console.log('ngOnInit loadTasks:');
  this.loadTasks();
}

loadTasks(): void {
  console.log('loadTasks:');
  this.loading = true;
  console.log('loadTasks:', this.loading);
  this.error = '';
  this.submitted = false;

  this.taskService.list().subscribe({
      next: (tasks) => {
      console.log('Tasks loaded:', tasks);
      this.tasks = tasks;
      this.loading = false;
  },
  error: (err) => {
  this.error = 'No tasks are available at the moment.';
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

saveTask(): void {

  this.submitted = true;

  const savePayload: SaveTaskPayload = {
  title: this.activeForm.title.trim(),
  description: this.activeForm.description?.trim() || '',
  priority: this.activeForm.priority.trim(),
  deadline: this.activeForm.deadline  ? `${this.activeForm.deadline}T00:00:00.000001Z` : '',
  status: this.activeForm.status,
  assignee: this.activeForm.assignee.trim(),
  createdBy: this.activeForm.createdBy.trim(),
  };


  const request = this.editingId === null
   ? this.taskService.create(savePayload)
   : this.taskService.update(this.editingId, savePayload);

  request.subscribe({
   next: () => {
     this.cancelEdit();
     this.loadTasks();
   },
   error: () => {
     this.error = 'Could not save the task.';
   },
  });

}

editTask(task: SaveTask): void {
  this.popupForm = true;
  this.editTaskForm = true;
  this.editingId = task.id;
  this.activeForm = {
    title: task.title,
    description: task.description,
    priority: task.priority,
    deadline: task.deadline.slice(0, 10),
    status: task.status,
    assignee: task.assignee,
    createdBy: task.createdBy,
  };
 this.submitted = true;
}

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
  this.activeForm = this.emptyForm();
  this.submitted = false;
}

private emptyForm(): TaskPayload {
  return { title: '', description: '', priority: 'LOW', deadline: '', status:'TODO', assignee: '', createdBy: '', createdAt: '', updatedAt: '' };
}

}
