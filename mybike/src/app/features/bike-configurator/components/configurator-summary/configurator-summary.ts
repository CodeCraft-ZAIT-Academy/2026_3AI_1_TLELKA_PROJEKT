
import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

import { BikeConfiguratorService } from '../../services/bike-configurator';

@Component({
  selector: 'app-configurator-summary',
  standalone: true,
  imports: [
    CurrencyPipe,
    MatCardModule,
    MatButtonModule
  ],
  templateUrl: './configurator-summary.html',
  styleUrl: './configurator-summary.css'
})
export class ConfiguratorSummary {

  // @req P17 – získanie zdieľaného stavu cez inject()
  readonly configurator = inject(BikeConfiguratorService);

  clearSelection(): void {
    this.configurator.clearFrame();
  }
}
