import { Routes } from '@angular/router';
import { HomePage } from './pages/home';
import { NotFoundPage } from './pages/not-found';
import { ProjectPage } from './pages/project';
import { ProjectsPage } from './pages/projects';

export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'projects', component: ProjectsPage },
  { path: 'projects/:slug', component: ProjectPage },
  { path: '**', component: NotFoundPage },
];
