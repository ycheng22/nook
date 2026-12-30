import { ViewportScroller } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { site } from './site';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './app.html',
})
export class App {
  protected readonly site = site;

  constructor() {
    // Leaves room for the menu at the top when a link jumps to the comments
    inject(ViewportScroller).setOffset([0, 40]);
  }

  protected showContact(footer: HTMLElement, mail: HTMLElement) {
    footer.scrollIntoView();
    mail.focus({ preventScroll: true });
  }
}
