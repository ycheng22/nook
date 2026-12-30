import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <section class="py-28 text-center md:py-40">
      <h1 class="text-[clamp(2.4rem,5.4vw,3.75rem)] leading-[1.08] tracking-[-0.04em]">
        This page doesn't exist
      </h1>
      <p class="mt-4 text-lg text-soft">The address may be mistyped, or the project was renamed.</p>
      <a routerLink="/projects" class="btn btn-dark mt-8">See all projects</a>
    </section>
  `,
})
export class NotFoundPage {}
