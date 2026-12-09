import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { InquiryModalService } from '../inquiry-modal/inquiry-modal.service';

@Component({
  imports: [RouterLink],
  selector: 'app-footer',
  templateUrl: './footer.html',
})
export class Footer {
  private readonly inquiryModal = inject(InquiryModalService);

  protected openInquiryModal(): void {
    this.inquiryModal.open();
  }
}
