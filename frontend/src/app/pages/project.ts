import { httpResource } from '@angular/common/http';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommentForm } from '../comment-form';
import { LikeButton } from '../like-button';
import { LoadState } from '../load-state';
import { ProjectStore } from '../project-store';
import { ProjectDetail } from '../projects';
import { NotFoundPage } from './not-found';

@Component({
  selector: 'app-project',
  imports: [CommentForm, LikeButton, LoadState, NotFoundPage, RouterLink],
  templateUrl: './project.html',
})
export class ProjectPage {
  protected readonly store = inject(ProjectStore);

  // The last part of the address: /projects/dry-ride gives "dry-ride"
  readonly slug = input.required<string>();
  // Title, picture and likes come from the list, the text and the comments from here
  protected readonly detail = httpResource<ProjectDetail>(() => `/api/projects/${this.slug()}`);
  protected readonly project = computed(() =>
    this.store.projects().find((p) => p.slug === this.slug()),
  );
}
