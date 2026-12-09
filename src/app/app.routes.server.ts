import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: '',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'prueba-uno',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'prueba-dos',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'prueba-tres',
    renderMode: RenderMode.Prerender,
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];