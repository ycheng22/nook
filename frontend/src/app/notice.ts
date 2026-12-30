import { Service, signal } from '@angular/core';

// A short message at the bottom of the screen
@Service()
export class Notice {
  private readonly current = signal('');
  readonly text = this.current.asReadonly();
  private timer?: ReturnType<typeof setTimeout>;

  show(text: string) {
    clearTimeout(this.timer);
    this.current.set(text);
    this.timer = setTimeout(() => this.current.set(''), 6000);
  }
}
