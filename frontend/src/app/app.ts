import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly headline = 'I make small tools for long working days';
  protected readonly intro =
    'I run the order desk at a bakery. In the evenings I describe the tools I wish we had, and AI helps me write them.';
}
