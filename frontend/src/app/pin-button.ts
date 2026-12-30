import { Component, inject, input } from '@angular/core';
import { Icon } from './icon';
import { Owner } from './owner';
import { Project } from './projects';

// On a project card. Visitors only see which projects are pinned.
@Component({
  selector: 'app-pin-button',
  imports: [Icon],
  template: `
    @if (owner.isOwner()) {
      <button
        type="button"
        class="badge min-h-11 px-4 hover:bg-ink hover:text-white"
        [class]="project().pinned_at ? 'bg-brand-pale' : 'bg-white'"
        [attr.aria-label]="(project().pinned_at ? 'Unpin ' : 'Pin ') + project().title"
        (click)="toggle()"
      >
        <app-icon name="pin" class="size-4" />{{ project().pinned_at ? 'Unpin' : 'Pin' }}
      </button>
    } @else if (project().pinned_at) {
      <span class="badge min-h-8 bg-white px-3"><app-icon name="pin" class="size-4" />Pinned</span>
    }
  `,
})
export class PinButton {
  protected readonly owner = inject(Owner);
  readonly project = input.required<Project>();
  private saving = false;

  protected async toggle() {
    if (this.saving) return;
    this.saving = true;
    await this.owner.togglePin(this.project());
    this.saving = false;
  }
}
