import { Routes } from '@angular/router';
export const routes: Routes = [
  {
    path: '',
  loadComponent: () => import('./home/home').then(m => m.Home)
  },
  {
    path: 'news',
  loadComponent: () => import('./news/news').then(m => m.News)
  },
  {
    path: 'events',
  loadComponent: () => import('./events/events').then(m => m.Events)
  },
  {
    path: 'add-event',
  loadComponent: () => import('./add-event/add-event').then(m => m.AddEvent)
  }
];
