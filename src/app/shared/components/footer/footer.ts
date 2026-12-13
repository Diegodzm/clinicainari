import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ClinicStructuredDataService } from '../../../services/clinic-structured-data.service';

@Component({
  imports: [RouterLink],
  selector: 'app-footer',
  templateUrl: './footer.html',
})
export class Footer {
  protected readonly phoneNumber = inject(ClinicStructuredDataService).phoneNumber;
}
