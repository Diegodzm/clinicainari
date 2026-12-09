import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class InquiryModalService {
  private dialog: HTMLDialogElement | undefined;

  register(dialog: HTMLDialogElement): void {
    this.dialog = dialog;
  }

  unregister(dialog: HTMLDialogElement): void {
    if (this.dialog === dialog) {
      this.dialog = undefined;
    }
  }

  open(): void {
    if (!this.dialog) {
      throw new Error('El formulario de consulta todavía no está disponible.');
    }

    if (!this.dialog.open) {
      this.dialog.showModal();
    }
  }

  close(): void {
    if (this.dialog?.open) {
      this.dialog.close();
    }
  }
}
