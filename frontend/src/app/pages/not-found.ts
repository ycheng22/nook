import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <section class="py-24 sm:py-40 text-center">
      <h1 class="text-4xl sm:text-6xl tracking-[-0.04em]">This page doesn't exist</h1>
      <p class="mt-4 text-lg text-soft">The address may be mistyped, or the project was renamed.</p>
      <a routerLink="/projects" class="btn btn-dark mt-8">See all projects</a>
    </section>
  `,
})
export class NotFoundPage {}
