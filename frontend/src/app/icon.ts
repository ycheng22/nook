import { Component, computed, input } from '@angular/core';

// Each icon is one line drawn on a 24 x 24 grid.
const paths = {
  heart:
    'M12 20.5S3.5 15.6 3.5 9.4A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8.5 2.4C20.5 15.6 12 20.5 12 20.5z',
  comment: 'M20.5 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4.5a8 8 0 1 1 15-4z',
  pin: 'M9 3.5h6l-.8 6 3.3 3.5v2h-11v-2l3.3-3.5zM12 15v6',
  grid: 'M4 4h6.5v6.5H4zM13.5 4H20v6.5h-6.5zM4 13.5h6.5V20H4zM13.5 13.5H20V20h-6.5z',
  chart: 'M5 20v-8M12 20V5M19 20v-11M2.5 20h19',
  book: 'M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2zM14.5 4v7L12 9l-2.5 2V4',
  umbrella: 'M3 13a9 9 0 0 1 18 0zM12 13v5.5a2 2 0 0 0 4 0M12 2v2',
  cutlery: 'M7 3v6a2.5 2.5 0 0 0 5 0V3M9.5 11.5V21M17.5 21V3c-2 1.5-3 4.5-3 9h3',
  receipt: 'M5 3v18l2.3-1.5L9.7 21l2.3-1.5 2.3 1.5 2.4-1.5L19 21V3zM9 8h6M9 12h6',
  plant: 'M12 21v-9M12 13c0-4.5-3-7-8-7 0 4.5 3 7 8 7zM12 10c0-4 3-6.5 8-6.5 0 4-3 6.5-8 6.5z',
};

export type IconName = keyof typeof paths;

@Component({
  selector: 'app-icon',
  template: `
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      class="block size-full stroke-current stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round]"
      [class]="filled() ? 'fill-current' : 'fill-none'"
    >
      <path [attr.d]="path()" />
    </svg>
  `,
})
export class Icon {
  readonly name = input.required<IconName>();
  readonly filled = input(false);
  protected readonly path = computed(() => paths[this.name()] ?? paths.grid);
}
