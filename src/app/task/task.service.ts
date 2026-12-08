import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task, TaskPayload } from '../models/task';
import { SaveTask, SaveTaskPayload } from '../models/save-task';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8081/api/v1/tasks';

  list(): Observable<Task[]> {
    return this.http.get<Task[]>(this.apiUrl);
  }

  create(task: SaveTaskPayload): Observable<SaveTask> {
    return this.http.post<SaveTask>(this.apiUrl, task);
  }

  update(id: number, task: SaveTaskPayload): Observable<SaveTask> {
    return this.http.put<SaveTask>(`${this.apiUrl}/${id}`, task);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
