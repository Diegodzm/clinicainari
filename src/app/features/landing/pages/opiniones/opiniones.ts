import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  PLATFORM_ID,
  ViewChild,
  inject,
} from '@angular/core';

@Component({
  selector: 'app-opiniones',
  standalone: true,
  template: `
    <section class="mx-auto max-w-6xl px-4 py-12">
      <div class="mb-8 text-center">
        <h2
          class="font-display text-balance text-2xl font-normal leading-snug tracking-tight text-[#4b4a2f] sm:text-3xl"
        >
          Opiniones de pacientes
        </h2>
        <p class="mt-2 text-sm leading-relaxed text-[#777460]">
          Tu opinión nos ayuda a seguir mejorando
        </p>
      </div>

      <div #widgetHost class="w-full min-h-[320px]">
        <div class="sk-ww-google-reviews" data-embed-id="25735010"></div>
      </div>
    </section>
  `,
})
export class Opiniones implements AfterViewInit, OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);

  @ViewChild('widgetHost', { static: true })
  private readonly widgetHost?: ElementRef<HTMLElement>;

  private scriptEl?: HTMLScriptElement;

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const host = this.widgetHost?.nativeElement;
    if (!host) {
      return;
    }

    const scriptSrc = 'https://widgets.sociablekit.com/google-reviews/widget.js';

    const existingScript = document.querySelector<HTMLScriptElement>(`script[src="${scriptSrc}"]`);

    if (existingScript) {
      existingScript.remove();
    }

    const script = document.createElement('script');
    script.src = scriptSrc;
    script.defer = true;

    host.appendChild(script);
    this.scriptEl = script;
  }

  ngOnDestroy(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.scriptEl?.remove();
    }
  }
}
