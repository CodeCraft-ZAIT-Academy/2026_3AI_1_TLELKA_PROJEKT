
import { Component, input, output } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { CurrencyPipe } from '@angular/common';

import { BikeFrame } from '../../models/bike-frame';

@Component({
  selector: 'app-frame-card',
  standalone: true,
  imports: [
    MatCardModule,
    MatButtonModule,
    CurrencyPipe
  ],
  templateUrl: './frame-card.html',
  styleUrl: './frame-card.css'
})
export class FrameCard {

  // @req P5 – prijímanie údajov od rodiča cez input()
  readonly frame = input.required<BikeFrame>();

  // @req P5 – informácia o vybranom ráme
  readonly selected = input<boolean>(false);

  // @req P5 – oznámenie výberu rámu rodičovi cez output()
  readonly frameSelected = output<BikeFrame>();

  selectFrame(): void {
    this.frameSelected.emit(this.frame());
  }
}
