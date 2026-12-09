import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { InquiryModalService } from '../../../../shared/components/inquiry-modal/inquiry-modal.service';

@Component({
  imports: [RouterLink],
  selector: 'app-contact',
  templateUrl: './contact.html',
})
export class Contact {
  private readonly inquiryModal = inject(InquiryModalService);

  protected openInquiryModal(): void {
    this.inquiryModal.open();
  }
}
