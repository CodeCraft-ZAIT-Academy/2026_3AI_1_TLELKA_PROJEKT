//export interface BikeFork {}

import { BikeComponentBase, BikeFocus } from './bike-types';

/* @req P2 – model vidlice */

export interface BikeFork extends BikeComponentBase {
  category: 'fork';
  suspensionTravel: number;
  focus: BikeFocus;
  wheelSize: number;
  compatibleFrameIds: string[];
  axleType: string;
  steererType: string;
}
