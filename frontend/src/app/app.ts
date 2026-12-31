import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { site } from './site';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './app.html',
})
export class App {
  protected readonly site = site;
}
