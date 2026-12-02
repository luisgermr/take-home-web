import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { CreateTask, Task, TaskPage, UpdateTask } from './task.model';

/**
 * HTTP adapter. Uses a relative `/api` URL: the dev server proxies it (proxy.conf.json)
 * and nginx proxies it in the container, so the same build works with either backend.
 */
@Injectable({ providedIn: 'root' })
export class TasksApi {
  private readonly http = inject(HttpClient);
  private readonly url = '/api/v1/tasks';

  list(limit = 50, offset = 0): Promise<TaskPage> {
    return firstValueFrom(this.http.get<TaskPage>(this.url, { params: { limit, offset } }));
  }

  create(body: CreateTask): Promise<Task> {
    return firstValueFrom(this.http.post<Task>(this.url, body));
  }

  update(id: string, body: UpdateTask): Promise<Task> {
    return firstValueFrom(this.http.patch<Task>(`${this.url}/${id}`, body));
  }

  remove(id: string): Promise<void> {
    return firstValueFrom(this.http.delete<void>(`${this.url}/${id}`));
  }
}
