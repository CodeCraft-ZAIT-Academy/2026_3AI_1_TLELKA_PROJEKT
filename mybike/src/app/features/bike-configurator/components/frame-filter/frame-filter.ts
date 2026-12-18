
import { Component, output } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';

import { BikeFrameType } from '../../models/bike-types';

export type FrameFilterType = BikeFrameType | 'all';

@Component({
  selector: 'app-frame-filter',
  standalone: true,
  imports: [
    MatFormFieldModule,
    MatSelectModule
  ],
  templateUrl: './frame-filter.html',
  styleUrl: './frame-filter.css'
})
export class FrameFilter {

  // @req P5 – odovzdanie vybraného filtra rodičovi
  readonly filterChanged = output<FrameFilterType>();

  selectedFilter: FrameFilterType = 'all';

  onFilterChange(value: FrameFilterType): void {
    this.selectedFilter = value;
    this.filterChanged.emit(value);
  }
}
