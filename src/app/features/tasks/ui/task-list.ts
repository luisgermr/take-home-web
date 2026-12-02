import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Task } from '../data/task.model';

@Component({
  selector: 'app-task-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ul>
      @for (task of tasks(); track task.id) {
        <li [class.done]="task.status === 'done'">
          <label>
            <input
              type="checkbox"
              [checked]="task.status === 'done'"
              (change)="toggled.emit(task)"
            />
            {{ task.title }}
          </label>
          <button
            type="button"
            [attr.aria-label]="'Delete ' + task.title"
            (click)="removed.emit(task.id)"
          >
            ✕
          </button>
        </li>
      } @empty {
        <li class="empty">No tasks yet.</li>
      }
    </ul>
  `,
  styles: `
    ul {
      list-style: none;
      padding: 0;
    }
    li {
      display: flex;
      justify-content: space-between;
      padding: 0.5rem 0;
      border-bottom: 1px solid #eee;
    }
    .done label {
      text-decoration: line-through;
      opacity: 0.6;
    }
  `,
})
export class TaskList {
  readonly tasks = input.required<Task[]>();
  readonly toggled = output<Task>();
  readonly removed = output<string>();
}
