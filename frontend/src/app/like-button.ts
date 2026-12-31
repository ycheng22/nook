import { Component, inject, input } from '@angular/core';
import { Icon } from './icon';
import { ProjectStore } from './project-store';
import { Project } from './projects';

@Component({
  selector: 'app-like-button',
  imports: [Icon],
  templateUrl: './like-button.html',
})
export class LikeButton {
  protected readonly store = inject(ProjectStore);
  readonly project = input.required<Project>();
}
