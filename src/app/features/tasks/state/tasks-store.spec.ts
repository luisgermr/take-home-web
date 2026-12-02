import { TestBed } from '@angular/core/testing';
import { TasksApi } from '../data/tasks-api';
import { Task } from '../data/task.model';
import { TasksStore } from './tasks-store';

const task = (id: string, status: Task['status'] = 'pending'): Task => ({
  id,
  title: `Task ${id}`,
  description: null,
  status,
  createdAt: '2026-01-01T00:00:00Z',
  updatedAt: '2026-01-01T00:00:00Z',
});

// Unit: the store with a fake API (no HTTP).
describe('TasksStore', () => {
  let api: { [K in keyof TasksApi]: ReturnType<typeof vi.fn> };
  let store: TasksStore;

  beforeEach(() => {
    api = { list: vi.fn(), create: vi.fn(), update: vi.fn(), remove: vi.fn() };
    TestBed.configureTestingModule({ providers: [{ provide: TasksApi, useValue: api }] });
    store = TestBed.inject(TasksStore);
  });

  it('loads tasks and derives the pending count', async () => {
    api.list.mockResolvedValue({ items: [task('1'), task('2', 'done')], total: 2 });
    await store.load();
    expect(store.tasks().length).toBe(2);
    expect(store.pendingCount()).toBe(1);
    expect(store.loading()).toBe(false);
  });

  it('prepends a created task', async () => {
    api.list.mockResolvedValue({ items: [task('1')], total: 1 });
    api.create.mockResolvedValue(task('2'));
    await store.load();
    await store.add('Task 2');
    expect(store.tasks().map((t) => t.id)).toEqual(['2', '1']);
  });

  it('toggles status through the API', async () => {
    api.list.mockResolvedValue({ items: [task('1')], total: 1 });
    api.update.mockResolvedValue(task('1', 'done'));
    await store.load();
    await store.toggle(store.tasks()[0]);
    expect(api.update).toHaveBeenCalledWith('1', { status: 'done' });
    expect(store.pendingCount()).toBe(0);
  });

  it('exposes an error and keeps state when the API fails', async () => {
    api.list.mockResolvedValue({ items: [task('1')], total: 1 });
    api.remove.mockRejectedValue(new Error('boom'));
    await store.load();
    await store.remove('1');
    expect(store.error()).toContain('Something went wrong');
    expect(store.tasks().length).toBe(1);
  });
});
