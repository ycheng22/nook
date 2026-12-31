import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommentForm } from '../comment-form';
import { LikeButton } from '../like-button';
import { ProjectStore } from '../project-store';
import { NotFoundPage } from './not-found';

@Component({
  selector: 'app-project',
  imports: [CommentForm, LikeButton, NotFoundPage, RouterLink],
  templateUrl: './project.html',
})
export class ProjectPage {
  private readonly store = inject(ProjectStore);

  // The last part of the address: /projects/dry-ride gives "dry-ride"
  readonly slug = input.required<string>();
  protected readonly project = computed(() =>
    this.store.projects().find((p) => p.slug === this.slug()),
  );
}
