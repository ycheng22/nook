import { Component, inject } from '@angular/core';
import { ProjectCard } from '../project-card';
import { ProjectStore } from '../project-store';

@Component({
  selector: 'app-projects',
  imports: [ProjectCard],
  templateUrl: './projects.html',
})
export class ProjectsPage {
  protected readonly store = inject(ProjectStore);
}
