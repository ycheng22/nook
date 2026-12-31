import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LikeButton } from './like-button';
import { Project } from './projects';

@Component({
  selector: 'app-project-card',
  imports: [LikeButton, RouterLink],
  templateUrl: './project-card.html',
})
export class ProjectCard {
  readonly project = input.required<Project>();
}
