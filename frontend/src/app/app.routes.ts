import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Routes } from '@angular/router';
import { HomePage } from './pages/home';
import { NotFoundPage } from './pages/not-found';
import { ProjectPage } from './pages/project';
import { ProjectsPage } from './pages/projects';
import { ProjectStore } from './project-store';
import { site } from './site';

const projectTitle = (route: ActivatedRouteSnapshot) => {
  const project = inject(ProjectStore).find(route.params['slug']);
  return `${project?.title ?? 'Page not found'} | ${site.name}`;
};

export const routes: Routes = [
  { path: '', component: HomePage, title: site.name },
  { path: 'projects', component: ProjectsPage, title: `Projects | ${site.name}` },
  { path: 'projects/:slug', component: ProjectPage, title: projectTitle },
  { path: '**', component: NotFoundPage, title: `Page not found | ${site.name}` },
];
