import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { projects } from '../projects';
import { NotFoundPage } from './not-found';

@Component({
  selector: 'app-project',
  imports: [NotFoundPage, RouterLink],
  templateUrl: './project.html',
})
export class ProjectPage {
  // The last part of the address: /projects/dry-ride gives "dry-ride"
  readonly slug = input.required<string>();
  protected readonly project = computed(() => projects.find((p) => p.slug === this.slug()));
}
