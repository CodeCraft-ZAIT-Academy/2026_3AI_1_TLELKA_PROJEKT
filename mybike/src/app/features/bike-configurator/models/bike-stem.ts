//export interface BikeStem {}

import { BikeComponentBase } from './bike-types';

/* @req P2 – model predstavca */

export interface BikeStem extends BikeComponentBase {
  category: 'stem';
  length: number;
  angle: number;
  material: string;
}
