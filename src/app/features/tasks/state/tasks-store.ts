import { Injectable, computed, inject, signal } from '@angular/core';
import { TasksApi } from '../data/tasks-api';
import { Task } from '../data/task.model';

/**
 * Feature state with signals: components read signals, and mutate only through methods.
 * Depends on TasksApi, which tests replace with a fake.
 */
@Injectable({ providedIn: 'root' })
export class TasksStore {
  private readonly api = inject(TasksApi);
  private readonly state = signal<{ tasks: Task[]; loading: boolean; error: string | null }>({
    tasks: [],
    loading: false,
    error: null,
  });

  readonly tasks = computed(() => this.state().tasks);
  readonly loading = computed(() => this.state().loading);
  readonly error = computed(() => this.state().error);
  readonly pendingCount = computed(() => this.tasks().filter((t) => t.status !== 'done').length);

  load(): Promise<void> {
    return this.run(async () => {
      const page = await this.api.list();
      this.patch({ tasks: page.items });
    });
  }

  add(title: string): Promise<void> {
    return this.run(async () => {
      const task = await this.api.create({ title });
      this.patch({ tasks: [task, ...this.tasks()] });
    });
  }

  toggle(task: Task): Promise<void> {
    return this.run(async () => {
      const status = task.status === 'done' ? 'pending' : 'done';
      const updated = await this.api.update(task.id, { status });
      this.patch({ tasks: this.tasks().map((t) => (t.id === updated.id ? updated : t)) });
    });
  }

  remove(id: string): Promise<void> {
    return this.run(async () => {
      await this.api.remove(id);
      this.patch({ tasks: this.tasks().filter((t) => t.id !== id) });
    });
  }

  /** One place for loading/error handling (DRY across every action). */
  private async run(action: () => Promise<void>): Promise<void> {
    this.patch({ loading: true, error: null });
    try {
      await action();
    } catch {
      this.patch({ error: 'Something went wrong. Please try again.' });
    } finally {
      this.patch({ loading: false });
    }
  }

  private patch(changes: Partial<ReturnType<typeof this.state>>): void {
    this.state.update((s) => ({ ...s, ...changes }));
  }
}
