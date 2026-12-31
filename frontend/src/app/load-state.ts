import { HttpResourceRef } from '@angular/common/http';
import { Component, input } from '@angular/core';

// Stands in for something that is still on its way, or that didn't arrive
@Component({
  selector: 'app-load-state',
  template: `
    @if (resource().error()) {
      <div class="panel px-6 py-12 text-center" role="alert">
        <p>This part didn't load.</p>
        <button type="button" class="btn mt-4" (click)="resource().reload()">Try again</button>
      </div>
    } @else {
      <p class="py-12 text-center text-soft" role="status">Loading</p>
    }
  `,
})
export class LoadState {
  readonly resource = input.required<HttpResourceRef<unknown>>();
}
