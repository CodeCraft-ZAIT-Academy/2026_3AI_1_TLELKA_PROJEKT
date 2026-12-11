//export interface BikeDrivetrain {}

import { BikeComponentBase } from './bike-types';

/* @req P2 – model radenia */

export interface BikeDrivetrain extends BikeComponentBase {
  category: 'drivetrain';
  speedCount: number;
  cassetteRange: string;
  cranksetIncluded: boolean;
}
