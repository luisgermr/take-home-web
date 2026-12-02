import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { TasksStore } from './state/tasks-store';
import { TaskForm } from './ui/task-form';
import { TaskList } from './ui/task-list';

/** Container: connects the store to presentational components. */
@Component({
  selector: 'app-tasks-page',
  imports: [TaskForm, TaskList],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h1>
      Tasks <small>({{ store.pendingCount() }} pending)</small>
    </h1>
    <app-task-form [disabled]="store.loading()" (created)="store.add($event)" />
    @if (store.error(); as error) {
      <p role="alert">{{ error }}</p>
    }
    <app-task-list
      [tasks]="store.tasks()"
      (toggled)="store.toggle($event)"
      (removed)="store.remove($event)"
    />
  `,
})
export class TasksPage implements OnInit {
  protected readonly store = inject(TasksStore);

  ngOnInit(): void {
    void this.store.load();
  }
}
