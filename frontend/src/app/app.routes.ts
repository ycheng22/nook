import { Routes } from '@angular/router';
import { HomePage } from './pages/home';
import { NotFoundPage } from './pages/not-found';
import { ProjectPage } from './pages/project';
import { ProjectsPage } from './pages/projects';
import { site } from './site';

export const routes: Routes = [
  { path: '', component: HomePage, title: site.name },
  { path: 'projects', component: ProjectsPage, title: `Projects | ${site.name}` },
  // This page sets its own title, because it has to load the project first
  { path: 'projects/:slug', component: ProjectPage },
  { path: '**', component: NotFoundPage, title: `Page not found | ${site.name}` },
];
