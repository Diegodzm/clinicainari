import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/landing/pages/home/home').then((m) => m.Home),
    title: 'Clínica Inari | Odontología, Estética & Bienestar',
  },
  {
    path: 'servicios',
    loadComponent: () =>
      import('./features/landing/pages/services/services').then((m) => m.Services),
    title: 'Servicios odontológicos | Clínica Inari',
  },
  {
    path: 'casos',
    loadComponent: () => import('./features/landing/pages/cases/cases').then((m) => m.Cases),
    title: 'Casos clínicos | Clínica Inari',
  },
  {
    path: 'opiniones',
    loadComponent: () =>
      import('./features/landing/pages/opiniones/opiniones').then((m) => m.Opiniones),
    title: 'Opiniones de pacientes | Clínica Inari',
  },
  {
    path: 'equipo',
    loadComponent: () => import('./features/landing/pages/team/team').then((m) => m.Team),
    title: 'Nuestro equipo | Clínica Inari',
  },
  {
  path: 'admin',
  loadComponent: () => import('./features/admin/admin').then((m) => m.Admin),
},
  {
    path: 'nosotros',
    loadComponent: () => import('./features/landing/pages/about/about').then((m) => m.About),
    title: 'Nosotros | Clínica Inari',
  },
  {
    path: 'contacto',
    loadComponent: () => import('./features/landing/pages/contact/contact').then((m) => m.Contact),
    title: 'Contacto | Clínica Inari',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
