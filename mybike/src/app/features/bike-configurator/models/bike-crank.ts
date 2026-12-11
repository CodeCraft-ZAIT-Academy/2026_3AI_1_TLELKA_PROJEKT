//export interface BikeCrank {}

import { BikeComponentBase, CrankType } from './bike-types';

/* @req P2 – model kľúk */

export interface BikeCrank extends BikeComponentBase {
  category: 'crank';
  crankLength: number;
  chainringSize: 30 | 32 | 34 | 36;
  crankType: CrankType;
}
