import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
  signal,
  viewChild,
} from '@angular/core';
import { environment } from '../../../../environments/environment';
import { TurnstileWidget } from '../turnstile-widget/turnstile-widget';
import { InquiryModalService } from './inquiry-modal.service';

const requestTypes = ['Consulta', 'Agendamiento'] as const;
type RequestType = (typeof requestTypes)[number];

const procedures = [
  'Diseño de sonrisa',
  'Ortodoncia',
  'Limpieza',
  'Blanqueamiento',
  'Cirugía y extracciones',
  'Evaluación general',
];

function isRequestType(value: string): value is RequestType {
  return requestTypes.some((requestType) => requestType === value);
}

@Component({
  selector: 'app-inquiry-modal',
  imports: [TurnstileWidget],
  styleUrl: './inquiry-modal.css',
  templateUrl: './inquiry-modal.html',
})
export class InquiryModal implements AfterViewInit, OnDestroy {
  @ViewChild('dialog', { static: true }) private dialog!: ElementRef<HTMLDialogElement>;
  private turnstileWidget = viewChild<TurnstileWidget>('turnstileRef');

  protected readonly siteKey = environment.turnstileSiteKey;
  protected readonly turnstileToken = signal<string | null>(null);
  protected readonly turnstileError = signal(false);
  protected readonly selectedRequestType = signal<RequestType | ''>('');

  constructor(private readonly inquiryModal: InquiryModalService) {}

  ngAfterViewInit(): void {
    this.inquiryModal.register(this.dialog.nativeElement);
  }

  ngOnDestroy(): void {
    this.inquiryModal.unregister(this.dialog.nativeElement);
  }

  protected onTurnstileVerified(token: string): void {
    this.turnstileToken.set(token);
    this.turnstileError.set(false);
  }

  protected onTurnstileExpired(): void {
    this.turnstileToken.set(null);
  }

  protected onTurnstileError(): void {
    this.turnstileToken.set(null);
    this.turnstileError.set(true);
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

    if (!isRequestType(requestType)) {
      const requestTypeField = form.elements.namedItem('requestType');
      if (requestTypeField instanceof HTMLSelectElement) {
        requestTypeField.setCustomValidity('Selecciona una opción válida.');
        requestTypeField.reportValidity();
      }
      return;
    }

    let procedure = '';
    if (requestType === 'Agendamiento') {
      const procedureField = form.elements.namedItem('procedure');
      if (
        !(procedureField instanceof HTMLSelectElement) ||
        !procedures.includes(procedureField.value)
      ) {
        if (procedureField instanceof HTMLSelectElement) {
          procedureField.setCustomValidity('Selecciona un procedimiento válido.');
          procedureField.reportValidity();
        }
        return;
      }
      procedure = procedureField.value;
    }

    if (!this.turnstileToken()) {
      this.turnstileError.set(true);
      return;
    }

    const whatsappUrl = buildWhatsAppUrl(trimmedName, requestType, procedure);
    this.resetForm(form);
    window.location.assign(whatsappUrl);
  }

  protected onRequestTypeChange(requestType: string, form: HTMLFormElement): void {
    this.selectedRequestType.set(isRequestType(requestType) ? requestType : '');

    const requestTypeField = form.elements.namedItem('requestType');
    const procedureField = form.elements.namedItem('procedure');
    if (requestTypeField instanceof HTMLSelectElement) {
      requestTypeField.setCustomValidity('');
    }
    if (procedureField instanceof HTMLSelectElement) {
      procedureField.value = '';
      procedureField.setCustomValidity('');
    }
  }

  protected clearProcedureError(select: HTMLSelectElement): void {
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
    this.turnstileToken.set(null);
    this.turnstileError.set(false);
    this.selectedRequestType.set('');
    this.turnstileWidget()?.reset();

    const nameField = form.elements.namedItem('name');
    const requestTypeField = form.elements.namedItem('requestType');
    const procedureField = form.elements.namedItem('procedure');
    if (nameField instanceof HTMLInputElement) {
      nameField.setCustomValidity('');
    }
    if (requestTypeField instanceof HTMLSelectElement) {
      requestTypeField.setCustomValidity('');
    }
    if (procedureField instanceof HTMLSelectElement) {
      procedureField.setCustomValidity('');
    }
  }
}

export function buildWhatsAppUrl(name: string, requestType: RequestType, procedure = ''): string {
  const message =
    requestType === 'Agendamiento'
      ? `Hola, mi nombre es ${name}. Vi su página web y quisiera agendar una hora para ${procedure}.`
      : `Hola, mi nombre es ${name}. Vi su página web y quisiera hacer una consulta.`;
  return `https://wa.me/${environment.whatsappPhone}?text=${encodeURIComponent(message)}`;
}
