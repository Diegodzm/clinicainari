import { Component, inject, signal } from '@angular/core';
import { InquiryModalService } from '../inquiry-modal/inquiry-modal.service';

@Component({
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  private readonly inquiryModal = inject(InquiryModalService);
  protected readonly menuOpen = signal(false);

  protected readonly navLinks = [
    { label: 'Servicios', path: '#servicios' },
    { label: 'Equipo', path: '#equipo' },
    { label: 'Nosotros', path: '#nosotros' },
    { label: 'Contacto', path: '#contacto' },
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
