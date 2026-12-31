import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../icon';
import { ProjectCard } from '../project-card';
import { ProjectStore } from '../project-store';
import { site } from '../site';

@Component({
  selector: 'app-home',
  imports: [Icon, ProjectCard, RouterLink],
  templateUrl: './home.html',
})
export class HomePage {
  protected readonly site = site;
  protected readonly projects = inject(ProjectStore).projects;
  protected readonly pinned = computed(() => this.projects().filter((project) => project.pinned));
}
