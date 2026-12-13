import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './shared/components/navbar/navbar';
import { InquiryModal } from './shared/components/inquiry-modal/inquiry-modal';
import { Footer } from './shared/components/footer/footer';
import { ClinicStructuredDataService } from './services/clinic-structured-data.service';

@Component({
  imports: [RouterOutlet, Navbar, Footer, InquiryModal],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('clinicainari');

  constructor() {
    inject(ClinicStructuredDataService).ensureJsonLdScript();
  }
}
