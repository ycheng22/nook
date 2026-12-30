import { Component, inject, input } from '@angular/core';
import { Icon } from './icon';
import { ProjectStore } from './project-store';
import { Project } from './projects';

@Component({
  selector: 'app-like-button',
  imports: [Icon],
  template: `
    <button
      type="button"
      class="action"
      [class.text-brand-deep]="project().liked"
      [attr.aria-pressed]="project().liked"
      [attr.aria-label]="'Like ' + project().title + ', ' + project().likes + ' likes'"
      (click)="toggle()"
    >
      <app-icon
        name="heart"
        [filled]="project().liked"
        [class]="project().liked ? 'text-brand motion-safe:animate-pop' : ''"
      />
      {{ project().likes }}
    </button>
  `,
})
export class LikeButton {
  private readonly store = inject(ProjectStore);
  readonly project = input.required<Project>();
  private saving = false;

  protected async toggle() {
    // A second click waits for the first one, so the server gets them in order
    if (this.saving) return;
    this.saving = true;
    await this.store.toggleLike(this.project());
    this.saving = false;
  }
}
