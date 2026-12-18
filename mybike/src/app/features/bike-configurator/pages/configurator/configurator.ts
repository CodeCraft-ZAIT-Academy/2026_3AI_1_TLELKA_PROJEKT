
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';

import { BikeFrame } from '../../models/bike-frame';
import { BikeFrameType } from '../../models/bike-types';
import { BIKE_FRAMES } from '../../data/frames';
import { BikeConfiguratorService } from '../../services/bike-configurator';

import { FrameCard } from '../../components/frame-card/frame-card';
import {
  FrameFilter,
  FrameFilterType
} from '../../components/frame-filter/frame-filter';
import { ConfiguratorSummary } from '../../components/configurator-summary/configurator-summary';

type SortOrder = 'default' | 'ascending' | 'descending';

@Component({
  selector: 'app-configurator',
  standalone: true,
  imports: [
    RouterLink,
    MatButtonModule,
    MatFormFieldModule,
    MatSelectModule,
    FrameCard,
    FrameFilter,
    ConfiguratorSummary
  ],
  templateUrl: './configurator.html',
  styleUrl: './configurator.css'
})
export class Configurator {

  // @req P17 – zdieľaná služba získaná pomocou inject()
  readonly configurator = inject(BikeConfiguratorService);

  // @req P17 – lokálny stav filtra
  readonly selectedFilter = signal<FrameFilterType>('all');

  // @req P17 – lokálny stav zoradenia
  readonly sortOrder = signal<SortOrder>('default');

  readonly frames = BIKE_FRAMES;

  // @req P18 – odvodený zoznam filtrovaných a zoradených rámov
  readonly filteredFrames = computed(() => {

    const filter = this.selectedFilter();
    const sort = this.sortOrder();

    let result: BikeFrame[] = [...this.frames];

    if (filter !== 'all') {
      result = result.filter(frame => frame.frameType === filter);
    }

    if (sort === 'ascending') {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === 'descending') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  });

  // @req P18 – počet zobrazených rámov
  readonly frameCount = computed(() => this.filteredFrames().length);

  onFilterChanged(filter: FrameFilterType): void {
    this.selectedFilter.set(filter);
  }

  onSortChanged(order: SortOrder): void {
    this.sortOrder.set(order);
  }

  selectFrame(frame: BikeFrame): void {
    this.configurator.selectFrame(frame);
  }

  isSelected(frame: BikeFrame): boolean {
    return this.configurator.configuration().frameId === frame.id;
  }
}
