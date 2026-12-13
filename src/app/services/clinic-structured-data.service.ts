import { DOCUMENT } from '@angular/common';
import { inject, Injectable, RendererFactory2 } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ClinicStructuredDataService {
  private readonly document = inject(DOCUMENT);
  private readonly renderer = inject(RendererFactory2).createRenderer(null, null);
  readonly phoneNumber = environment.whatsappPhone;

  readonly jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': ['Dentist', 'MedicalClinic'],
    name: 'Clínica Inari',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Nataniel Cox 31, Of. 58',
      addressLocality: 'Santiago Centro',
      addressRegion: 'Región Metropolitana',
      addressCountry: 'CL',
    },
    telephone: `+${this.phoneNumber}`,
    sameAs: ['https://www.instagram.com/clinicainarisantiago/'],
  }).replace(/</g, '\\u003c');

  ensureJsonLdScript(): void {
    if (this.document.getElementById('clinic-structured-data')) {
      return;
    }

    const script = this.renderer.createElement('script');
    this.renderer.setAttribute(script, 'id', 'clinic-structured-data');
    this.renderer.setAttribute(script, 'type', 'application/ld+json');
    this.renderer.setProperty(script, 'textContent', this.jsonLd);
    this.renderer.appendChild(this.document.head, script);
  }
}
