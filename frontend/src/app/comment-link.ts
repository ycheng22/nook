import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from './icon';
import { commentCount } from './project-store';
import { Project } from './projects';

@Component({
  selector: 'app-comment-link',
  imports: [Icon, RouterLink],
  template: `
    <a
      class="action"
      [routerLink]="['/projects', project().slug]"
      fragment="comments"
      [attr.aria-label]="count() + ' comments on ' + project().title"
    >
      <app-icon name="comment" />{{ count() }}
    </a>
  `,
})
export class CommentLink {
  readonly project = input.required<Project>();
  protected readonly count = computed(() => commentCount(this.project()));
}
