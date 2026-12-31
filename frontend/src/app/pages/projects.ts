import { Component, inject } from '@angular/core';
import { LoadState } from '../load-state';
import { ProjectCard } from '../project-card';
import { ProjectStore } from '../project-store';

@Component({
  selector: 'app-projects',
  imports: [LoadState, ProjectCard],
  templateUrl: './projects.html',
})
export class ProjectsPage {
  protected readonly store = inject(ProjectStore);
}
