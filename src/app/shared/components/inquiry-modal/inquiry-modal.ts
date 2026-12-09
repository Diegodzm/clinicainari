import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import { InquiryModalService } from './inquiry-modal.service';

const requestTypes = ['Agendamiento', 'Consulta', 'Otro'];

@Component({
  selector: 'app-inquiry-modal',
  styleUrl: './inquiry-modal.css',
  templateUrl: './inquiry-modal.html',
})
export class InquiryModal implements AfterViewInit, OnDestroy {
  @ViewChild('dialog', { static: true }) private dialog!: ElementRef<HTMLDialogElement>;

  constructor(private readonly inquiryModal: InquiryModalService) {}

  ngAfterViewInit(): void {
    this.inquiryModal.register(this.dialog.nativeElement);
  }

  ngOnDestroy(): void {
    this.inquiryModal.unregister(this.dialog.nativeElement);
  }

  protected submitInquiry(
    event: SubmitEvent,
    form: HTMLFormElement,
    name: string,
    requestType: string,
  ): void {
    event.preventDefault();

    if (!form.reportValidity()) {
      return;
    }

    const trimmedName = name.trim();
    if (!trimmedName) {
      const nameField = form.elements.namedItem('name');
      if (nameField instanceof HTMLInputElement) {
        nameField.setCustomValidity('Ingresa tu nombre para continuar.');
        nameField.reportValidity();
      }
      return;
    }

    if (!requestTypes.includes(requestType)) {
      const typeField = form.elements.namedItem('requestType');
      if (typeField instanceof HTMLSelectElement) {
        typeField.setCustomValidity('Selecciona un tipo de solicitud válido.');
        typeField.reportValidity();
      }
      return;
    }

    window.location.assign(buildWhatsAppUrl(trimmedName, requestType));
  }

  protected clearTypeError(select: HTMLSelectElement): void {
    select.setCustomValidity('');
  }

  protected closeModal(): void {
    this.inquiryModal.close();
  }

  protected closeOnBackdrop(event: MouseEvent, dialog: HTMLDialogElement): void {
    if (event.target === dialog) {
      this.inquiryModal.close();
    }
  }

  protected resetForm(form: HTMLFormElement): void {
    form.reset();
    const nameField = form.elements.namedItem('name');
    const typeField = form.elements.namedItem('requestType');
    if (nameField instanceof HTMLInputElement) {
      nameField.setCustomValidity('');
    }
    if (typeField instanceof HTMLSelectElement) {
      typeField.setCustomValidity('');
    }
  }
}

export function buildWhatsAppUrl(name: string, requestType: string): string {
  const message = `Hola, mi nombre es ${name}. Vi la Clínica Inari desde su página web y me interesa realizar esta solicitud: ${requestType}.`;
  return `https://wa.me/56948890439?text=${encodeURIComponent(message)}`;
}
