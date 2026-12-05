import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task, TaskPayload } from '../models/task';
import { CreateTask, CreateTaskPayload } from '../models/create-task';
import { UpdateTask, UpdateTaskPayload } from '../models/update-task';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8081/api/v1/tasks';

  list(): Observable<Task[]> {
    return this.http.get<Task[]>(this.apiUrl);
  }

  create(task: CreateTaskPayload): Observable<CreateTask> {
    return this.http.post<CreateTask>(this.apiUrl, task);
  }

  update(id: number, task: UpdateTaskPayload): Observable<UpdateTask> {
    return this.http.put<UpdateTask>(`${this.apiUrl}/${id}`, task);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
