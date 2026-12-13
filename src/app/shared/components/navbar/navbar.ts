import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { InquiryModalService } from '../inquiry-modal/inquiry-modal.service';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-navbar',
  templateUrl: './navbar.html',
})
export class Navbar {
  private readonly inquiryModal = inject(InquiryModalService);
  protected readonly menuOpen = signal(false);

  protected readonly navLinks = [
    { label: 'Servicios', path: '/servicios' },
    { label: 'Casos', path: '/casos' },
   
    { label: 'Equipo', path: '/equipo' },
    { label: 'Nosotros', path: '/nosotros' },
    { label: 'Contacto', path: '/contacto' },
    { label: 'Opiniones', path: '/opiniones' },
  ];

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  protected openInquiryModal(): void {
    this.closeMenu();
    this.inquiryModal.open();
  }
}
