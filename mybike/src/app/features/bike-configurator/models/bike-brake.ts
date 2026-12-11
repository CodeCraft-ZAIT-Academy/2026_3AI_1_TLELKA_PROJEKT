//export interface BikeBrake {}

import { BikeComponentBase, BikeFocus } from './bike-types';

/* @req P2 – model brzdy */

export interface BikeBrake extends BikeComponentBase {
  category: 'brake';
  pistonCount: 2 | 4;
  focus: BikeFocus;
  brakeType: string;
  compatibleRotorIds: string[];
}
