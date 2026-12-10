import { isPlatformBrowser } from '@angular/common';
import { Component, OnInit, PLATFORM_ID, inject } from '@angular/core';

@Component({
  selector: 'app-admin',
  standalone: true,
  template: `
    <section class="min-h-[60vh] flex items-center justify-center px-4">
      <p class="text-sm opacity-75">Redirigiendo a Sanity Studio...</p>
    </section>
  `,
})
export class Admin implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly studioUrl = 'https://clinica-inari.sanity.studio';

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.location.replace(this.studioUrl);
    }
  }
}