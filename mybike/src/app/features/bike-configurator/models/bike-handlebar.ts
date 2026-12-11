//export interface BikeHandlebar {}

import { BikeComponentBase } from './bike-types';

/* @req P2 – model riadidiel */

export interface BikeHandlebar extends BikeComponentBase {
  category: 'handlebar';
  width: 720 | 740 | 760 | 780 | 800;
  rise: number;
  backsweep: number;
  upsweep: number;
  material: string;
}
