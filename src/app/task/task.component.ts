import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task, TaskPayload } from '../models/task';
import { CreateTask, CreateTaskPayload } from '../models/create-task';
import { UpdateTask, UpdateTaskPayload } from '../models/update-task';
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
createTask = false;
submitted = false;
editingId: number | null = null;
form: TaskPayload = this.emptyForm();
updateForm: UpdateTaskPayload = this.emptyForm();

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
  const createPayload: CreateTaskPayload = {
    title: this.form.title.trim(),
    description: this.form.description?.trim() || '',
    priority: this.form.priority.trim(),
    deadline: this.form.deadline + 'T00:00:00.000001Z',
    assignee: this.form.assignee.trim(),
    createdBy: this.form.createdBy.trim(),
  };

  const updatePayload: UpdateTaskPayload = {
   title: this.form.title.trim(),
   description: this.form.description?.trim() || '',
   priority: this.form.priority.trim(),
   deadline: this.form.deadline + 'T00:00:00.000001Z',
   status: this.form.status,
   assignee: this.form.assignee.trim(),
   createdBy: this.form.createdBy.trim(),
  };

  const request = this.editingId === null
   ? this.taskService.create(createPayload)
   : this.taskService.update(this.editingId, updatePayload);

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

editTask(task: UpdateTask): void {
  this.editingId = task.id;
  this.updateForm = {
    title: task.title,
    description: task.description ?? '',
    priority: task.priority,
    deadline: task.deadline,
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
  this.form = this.emptyForm();
  this.submitted = false;
}

private emptyForm(): TaskPayload {
  return { title: '', description: '', priority: 'LOW', deadline: '', status:'TODO', assignee: '', createdBy: '', createdAt: '', updatedAt: '' };
}

}
