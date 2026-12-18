
import { Injectable, computed, signal } from '@angular/core';
import { BikeConfiguration } from '../models/bike-configuration';
import { BikeFrame } from '../models/bike-frame';
import { BIKE_FRAMES } from '../data/frames';

@Injectable({
  providedIn: 'root'
})
export class BikeConfiguratorService {

  // @req P17 – zdieľaný stav konfigurácie v signáloch
  private readonly _configuration = signal<BikeConfiguration>({
    id: 'current-bike',
    name: 'Môj bicykel',
    createdAt: new Date().toISOString(),
    frameId: null,
    forkId: null,
    wheelId: null,
    tireId: null,
    brakeId: null,
    rotorId: null,
    drivetrainId: null,
    crankId: null,
    handlebarId: null,
    stemId: null,
    seatpostId: null,
    crankLength: null,
    chainringSize: null,
    crankType: null,
    totalPrice: 0,
    isCompleted: false
  });

  // @req P17 – stav je vystavený iba na čítanie
  readonly configuration = this._configuration.asReadonly();

  // @req P18 – odvodená hodnota vybraného rámu
  readonly selectedFrame = computed(() => {
    const frameId = this._configuration().frameId;

    if (!frameId) {
      return null;
    }

    return BIKE_FRAMES.find(frame => frame.id === frameId) ?? null;
  });

  // @req P18 – odvodená hodnota celkovej ceny
  readonly totalPrice = computed(() => {
    return this.selectedFrame()?.price ?? 0;
  });

  // @req P17 – výber rámu mení stav bez priamej mutácie objektu
  selectFrame(frame: BikeFrame): void {
    this._configuration.update(configuration => ({
      ...configuration,
      frameId: frame.id,
      forkId: null,
      totalPrice: frame.price
    }));
  }

  // @req P17 – zrušenie výberu rámu
  clearFrame(): void {
    this._configuration.update(configuration => ({
      ...configuration,
      frameId: null,
      forkId: null,
      totalPrice: 0
    }));
  }

  // @req P17 – získanie aktuálne vybraného rámu
  getSelectedFrame(): BikeFrame | null {
    return this.selectedFrame();
  }
}
