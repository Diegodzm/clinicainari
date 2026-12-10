import { Component, inject, resource } from '@angular/core';
import { SanityCasesService } from '../../../../services/sanity-cases.service';

@Component({
  selector: 'app-cases',
  templateUrl: './cases.html',
})
export class Cases {
  protected readonly casesService = inject(SanityCasesService);
  protected readonly cases = resource({
    loader: () => this.casesService.getCases(),
  });
}
