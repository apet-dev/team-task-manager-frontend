import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task, TaskPayload } from '../models/task';
import { SaveTask, SaveTaskPayload } from '../models/save-task';
import { AuthService } from '../auth/auth-service';
import { TaskService } from './task.service';

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [ FormsModule ],
  templateUrl: './task.component.html',
  styleUrl: './task.component.css'
})
export class TaskComponent implements OnInit {

  constructor(public auth: AuthService) {
     console.log('TaskComponent start:');
  }

  private readonly taskService = inject(TaskService);

  username = '';
  authenticated = false;
  tasks: Task[] = [];
  loading = false;
  error = '';
  popupForm = false;
  createTaskForm = false;
  submitted = false;
  editTaskForm = false;
  editingId: string | null = null;
  activeForm: SaveTaskPayload = this.emptyForm();

  async ngOnInit(): Promise<void> {
    await this.auth.init();
    if (this.auth.isAuthenticated()) {
      console.log('Authenticated:', this.auth.isAuthenticated());
      this.authenticated = true;
      this.username = this.auth.getUsername() ?? '';
      console.log('username:', this.username);
      this.loadTasks();
    } else {
      this.continueToSignIn();
    }
  }

  continueToSignIn(): void {
    console.log('Starting Keycloak login');
    void this.auth.login();
  }

  async loadTasks() {
    console.log('loadTasks:');
    this.loading = true;
    this.error = '';
    this.submitted = false;
    this.tasks = await this.taskService.getAll();
    this.loading = false;
  }

  async saveTask(): Promise<void> {
    console.log('saveTask:');
    this.submitted = true;

    const savePayload: SaveTaskPayload = {
    title: this.activeForm.title.trim(),
    description: this.activeForm.description?.trim() || '',
    priority: this.activeForm.priority.trim(),
    deadline: this.activeForm.deadline  ? `${this.activeForm.deadline}T23:59:59.000001Z` : '',
    status: this.activeForm.status,
    assignee: this.activeForm.assignee.trim(),
    createdBy: this.activeForm.createdBy.trim(),
    };

    if (this.editingId) {
      await this.taskService.update(this.editingId, savePayload);
    } else {
      await this.taskService.create(savePayload);
    }

    await this.loadTasks();
    this.cancelEdit();
  }

  editTask(task: SaveTask): void{
    console.log('editTask:');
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

  async removeTask(id: string) {
    if (!confirm('Delete this task?')) return;
    await this.taskService.delete(id);
    if (this.auth.isAuthenticated()) {
      this.loadTasks();
    }
  }

  async logout() {
    await this.auth.logout();
    this.authenticated = false;
  }

  cancelEdit(): void {
    this.popupForm = false;
    this.editingId = null;
    this.submitted = false;
    this.activeForm = this.emptyForm();
  }

  private emptyForm(): TaskPayload {
    return { title: '', description: '', priority: 'LOW', deadline: '', status:'TODO', assignee: '', createdBy: '', createdAt: '', updatedAt: '' };
  }

}
