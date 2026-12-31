import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../icon';
import { ProjectCard } from '../project-card';
import { projects } from '../projects';
import { site } from '../site';

@Component({
  selector: 'app-home',
  imports: [Icon, ProjectCard, RouterLink],
  templateUrl: './home.html',
})
export class HomePage {
  protected readonly site = site;
  protected readonly projects = projects;
  protected readonly pinned = projects.filter((project) => project.pinned);
}
