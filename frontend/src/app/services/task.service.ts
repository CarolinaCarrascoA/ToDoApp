import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TodoTask, CreateTodoTaskDto, UpdateTodoTaskDto } from '../models/todo-task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private readonly apiUrl = 'http://localhost:5001/api/tasks';

  constructor(private http: HttpClient) { }

  // GET: api/tasks
  getTasks(): Observable<TodoTask[]> {
    return this.http.get<TodoTask[]>(this.apiUrl);
  }

  // GET: api/tasks/5
  getTask(id: number): Observable<TodoTask> {
    return this.http.get<TodoTask>(`${this.apiUrl}/${id}`);
  }

  // POST: api/tasks
  createTask(task: CreateTodoTaskDto): Observable<TodoTask> {
    return this.http.post<TodoTask>(this.apiUrl, task);
  }

  // PUT: api/tasks/5
  updateTask(id: number, task: UpdateTodoTaskDto): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, task);
  }

  // DELETE: api/tasks/5
  deleteTask(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // GET: api/tasks/completed
  getCompletedTasks(): Observable<TodoTask[]> {
    return this.http.get<TodoTask[]>(`${this.apiUrl}/completed`);
  }

  // GET: api/tasks/pending
  getPendingTasks(): Observable<TodoTask[]> {
    return this.http.get<TodoTask[]>(`${this.apiUrl}/pending`);
  }
}