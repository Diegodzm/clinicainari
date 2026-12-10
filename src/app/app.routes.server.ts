import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: '',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'servicios',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'casos',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'opiniones',
    renderMode: RenderMode.Prerender,
  },
  {
  path: 'admin',
  renderMode: RenderMode.Client,
},
  {
    path: 'equipo',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'nosotros',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'contacto',
    renderMode: RenderMode.Prerender,
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
