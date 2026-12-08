import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task, TaskPayload } from '../models/task';
import { AuthService } from '../auth/auth-service';
import { SaveTask, SaveTaskPayload } from '../models/save-task';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8081/api/v1/tasks';

  constructor(private auth: AuthService) {}

  private async headers(json = false): Promise<HeadersInit> {
    const token = await this.auth.accessToken();

    return {
          Authorization: `Bearer ${token}`,
          ...(json ? { 'Content-Type': 'application/json' } : {})
    };

  }

 async getAll(): Promise<Task[]> {
    const response = await fetch(this.apiUrl, {
      headers: await this.headers()
    });
    if (!response.ok) throw new Error(`GET tasks failed: ${response.status}`);
    return response.json();
  }

  async create(task: SaveTaskPayload): Promise<SaveTask> {
    const response = await fetch(this.apiUrl, {
      method: 'POST',
      headers: await this.headers(true),
      body: JSON.stringify(task)
    });
    if (!response.ok) throw new Error(`Create task failed: ${response.status}`);
    return response.json();
  }

  async update(id: string, task: SaveTaskPayload): Promise<SaveTask> {
    const response = await fetch(`${this.apiUrl}/${id}`, {
      method: 'PUT',
      headers: await this.headers(true),
      body: JSON.stringify(task)
    });
    if (!response.ok) throw new Error(`Update task failed: ${response.status}`);
    return response.json();
  }

  async delete(id: string): Promise<void> {
    const response = await fetch(`${this.apiUrl}/${id}`, {
      method: 'DELETE',
      headers: await this.headers()
    });
    if (!response.ok) throw new Error(`Delete task failed: ${response.status}`);
  }

}
