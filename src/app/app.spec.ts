import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the clinic brand in the navigation', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('nav a[aria-label="Clínica Inari, inicio"]')).toBeTruthy();
  });

  it('should link navigation to the individual pages', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();

    const links = fixture.nativeElement.querySelectorAll(
      'nav a[href^="/"]',
    ) as NodeListOf<HTMLAnchorElement>;
    const paths = Array.from(links, (link) => link.getAttribute('href'));

    expect(paths).toEqual(
      expect.arrayContaining([
        '/servicios',
        '/casos',
        '/opiniones',
        '/equipo',
        '/nosotros',
        '/contacto',
      ]),
    );
  });
});
