import { Component, input } from '@angular/core';

@Component({
  selector: 'app-tags',
  host: { class: 'block' },
  template: `
    <ul class="flex flex-wrap gap-1.5" aria-label="Made with">
      @for (tag of tags(); track tag) {
        <li class="rounded-full bg-[#f0f1f3] px-3 py-0.5 text-[13px] text-[#4d5056]">{{ tag }}</li>
      }
    </ul>
  `,
})
export class Tags {
  readonly tags = input.required<string[]>();
}
