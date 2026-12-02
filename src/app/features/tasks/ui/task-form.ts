import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';

/** Presentational: no services, only inputs/outputs. */
@Component({
  selector: 'app-task-form',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <form (submit)="submit($event)">
      <label for="title">New task</label>
      <input
        id="title"
        name="title"
        maxlength="200"
        placeholder="What needs to be done?"
        [value]="title()"
        (input)="title.set($any($event.target).value)"
      />
      <button type="submit" [disabled]="!canSubmit()">Add</button>
    </form>
  `,
})
export class TaskForm {
  readonly disabled = input(false);
  readonly created = output<string>();

  protected readonly title = signal('');
  protected readonly canSubmit = computed(() => !this.disabled() && this.title().trim() !== '');

  protected submit(event: Event): void {
    event.preventDefault();
    if (!this.canSubmit()) return;
    this.created.emit(this.title().trim());
    this.title.set('');
  }
}
