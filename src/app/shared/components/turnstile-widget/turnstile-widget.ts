import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  ElementRef,
  OnDestroy,
  PLATFORM_ID,
  afterNextRender,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          theme?: 'light' | 'dark' | 'auto';
          callback?: (token: string) => void;
          'expired-callback'?: () => void;
          'error-callback'?: () => void;
        }
      ) => string;
      reset: (widgetId: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}

@Component({
  selector: 'app-turnstile-widget',
  standalone: true,
  template: `<div #turnstileContainer class="flex justify-center"></div>`,
})
export class TurnstileWidget implements OnDestroy {
  siteKey = input.required<string>();
  theme = input<'light' | 'dark' | 'auto'>('light');

  verified = output<string>();
  expired = output<void>();
  errored = output<void>();

  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  private readonly container = viewChild.required<ElementRef<HTMLElement>>('turnstileContainer');
  private widgetId: string | null = null;

  constructor() {
    if (this.isBrowser) {
      afterNextRender(() => {
        this.loadAndRender();
      });
    }
  }

  private loadAndRender(): void {
    if (!this.isBrowser || typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src^="https://challenges.cloudflare.com/turnstile/v0/api.js"]'
    );

    if (window.turnstile) {
      this.renderWidget();
      return;
    }

    if (!existingScript) {
      const script = document.createElement('script');
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.defer = true;
      script.onload = () => this.renderWidget();
      document.head.appendChild(script);
    } else {
      existingScript.addEventListener('load', () => this.renderWidget(), { once: true });
    }
  }

  private renderWidget(): void {
    if (!this.isBrowser || typeof window === 'undefined' || !window.turnstile || this.widgetId) {
      return;
    }

    this.widgetId = window.turnstile.render(this.container().nativeElement, {
      sitekey: this.siteKey(),
      theme: this.theme(),
      callback: (token: string) => this.verified.emit(token),
      'expired-callback': () => this.expired.emit(),
      'error-callback': () => this.errored.emit(),
    });
  }

  reset(): void {
    if (!this.isBrowser || typeof window === 'undefined') {
      return;
    }

    if (window.turnstile && this.widgetId) {
      window.turnstile.reset(this.widgetId);
    }
  }

  ngOnDestroy(): void {
    if (!this.isBrowser || typeof window === 'undefined') {
      return;
    }

    if (window.turnstile && this.widgetId) {
      window.turnstile.remove(this.widgetId);
      this.widgetId = null;
    }
  }
}