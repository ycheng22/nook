import { Component } from '@angular/core';
import { ProjectCard } from '../project-card';
import { projects } from '../projects';

@Component({
  selector: 'app-projects',
  imports: [ProjectCard],
  templateUrl: './projects.html',
})
export class ProjectsPage {
  protected readonly projects = projects;
}
