//export interface BikeRotor {}

import { BikeComponentBase } from './bike-types';

/* @req P2 – model brzdového kotúča */

export interface BikeRotor extends BikeComponentBase {
  category: 'rotor';
  diameter: number;
  thickness: 1.8 | 2;
  mountingType: string;
}
