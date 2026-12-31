import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from './icon';
import { Project } from './projects';

@Component({
  selector: 'app-project-card',
  imports: [Icon, RouterLink],
  templateUrl: './project-card.html',
})
export class ProjectCard {
  readonly project = input.required<Project>();
}
