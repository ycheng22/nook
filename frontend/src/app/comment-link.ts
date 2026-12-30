import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from './icon';
import { Project } from './projects';

@Component({
  selector: 'app-comment-link',
  imports: [Icon, RouterLink],
  template: `
    <a
      class="action"
      [routerLink]="['/projects', project().slug]"
      fragment="comments"
      [attr.aria-label]="project().comment_count + ' comments on ' + project().title"
    >
      <app-icon name="comment" />{{ project().comment_count }}
    </a>
  `,
})
export class CommentLink {
  readonly project = input.required<Project>();
}
