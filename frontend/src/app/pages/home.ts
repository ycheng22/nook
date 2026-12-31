import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../icon';
import { LoadState } from '../load-state';
import { ProjectCard } from '../project-card';
import { ProjectStore } from '../project-store';
import { site } from '../site';

@Component({
  selector: 'app-home',
  imports: [Icon, LoadState, ProjectCard, RouterLink],
  templateUrl: './home.html',
})
export class HomePage {
  protected readonly site = site;
  protected readonly store = inject(ProjectStore);
  protected readonly pinned = computed(() => this.store.projects().filter((p) => p.pinned));
}
