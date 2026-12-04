import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UtmService } from '@core/services/utm.service';

@Component({
  selector: 'app-solutions-overview-page',
  imports: [RouterLink],
  templateUrl: './solutions-overview.page.html',
  styleUrl: './solutions-overview.page.css'
})
export class SolutionsOverviewPage {
  readonly utm = inject(UtmService);
}
