import { Component } from '@angular/core';
import { Routes } from '@angular/router';

@Component({
  selector: 'app-test-page-uno',
  template: `<section class="mx-auto max-w-4xl p-8"><h1 class="text-2xl font-bold">Página de Prueba Uno</h1><p class="mt-2 text-slate-600">Ruta activa: /prueba-uno</p></section>`,
})
class TestPageUno {}

@Component({
  selector: 'app-test-page-dos',
  template: `<section class="mx-auto max-w-4xl p-8"><h1 class="text-2xl font-bold">Página de Prueba Dos</h1><p class="mt-2 text-slate-600">Ruta activa: /prueba-dos</p></section>`,
})
class TestPageDos {}

@Component({
  selector: 'app-test-page-tres',
  template: `<section class="mx-auto max-w-4xl p-8"><h1 class="text-2xl font-bold">Página de Prueba Tres</h1><p class="mt-2 text-slate-600">Ruta activa: /prueba-tres</p></section>`,
})
class TestPageTres {}

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/landing/pages/home/home').then((m) => m.Home),
    title: 'Clínica Inari | Odontología, Estética & Bienestar',
  },
  {
    path: 'prueba-uno',
    component: TestPageUno,
    title: 'Prueba Uno | Clínica Inari',
  },
  {
    path: 'prueba-dos',
    component: TestPageDos,
    title: 'Prueba Dos | Clínica Inari',
  },
  {
    path: 'prueba-tres',
    component: TestPageTres,
    title: 'Prueba Tres | Clínica Inari',
  },
];