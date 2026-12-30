import { ViewportScroller } from '@angular/common';
import { afterEveryRender, Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Notice } from './notice';
import { Owner } from './owner';
import { site } from './site';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './app.html',
  host: {
    '(window:scroll)': 'updateMenu()',
    '(window:resize)': 'updateMenu()',
  },
})
export class App {
  protected readonly site = site;
  protected readonly notice = inject(Notice);
  protected readonly owner = inject(Owner);

  // Which menu item is raised. It follows what is on the screen.
  protected readonly active = signal<'projects' | 'contact' | null>(null);
  private readonly footer = viewChild.required<ElementRef<HTMLElement>>('footer');

  constructor() {
    // Leaves room for the menu at the top when a link jumps to the comments
    inject(ViewportScroller).setOffset([0, 40]);
    afterEveryRender(() => this.updateMenu());
  }

  protected updateMenu() {
    const footer = this.footer().nativeElement.getBoundingClientRect();
    const pinned = document.getElementById('pinned')?.getBoundingClientRect();
    const eyeLine = window.innerHeight * 0.4;

    if (footer.bottom < window.innerHeight + 80) {
      this.active.set('contact');
    } else if (location.pathname.startsWith('/projects')) {
      this.active.set('projects');
    } else if (pinned && pinned.top < eyeLine && pinned.bottom > eyeLine) {
      this.active.set('projects');
    } else {
      this.active.set(null);
    }
  }

  protected showContact(mail: HTMLElement) {
    this.footer().nativeElement.scrollIntoView();
    mail.focus({ preventScroll: true });
  }
}
