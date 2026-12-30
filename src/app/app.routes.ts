import { Routes } from '@angular/router';
import { HomePage } from './features/home/home.page';

export const APP_ROUTES: Routes = [
  {
    path: '',
    component: HomePage,
    title: 'Harikrishnan G V | Java Backend Developer | Spring Boot, REST APIs, Microservices',
  },
  {
    path: 'projects/:slug',
    loadComponent: () =>
      import('./features/project-detail/project-detail.page').then((m) => m.ProjectDetailPage),
    title: 'Project Case Study — Harikrishnan G V',
  },
  {
    path: '**',
    loadComponent: () => import('./features/not-found/not-found.page').then((m) => m.NotFoundPage),
    title: 'Route Not Found — Harikrishnan G V',
  },
];
