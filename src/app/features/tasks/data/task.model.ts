/** API contract shared by both backends (NestJS and FastAPI). */
export type TaskStatus = 'pending' | 'in_progress' | 'done';

export interface Task {
  id: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  createdAt: string;
  updatedAt: string;
}

export interface TaskPage {
  items: Task[];
  total: number;
  limit: number;
  offset: number;
}

export interface CreateTask {
  title: string;
  description?: string | null;
}

export type UpdateTask = Partial<CreateTask> & { status?: TaskStatus };
