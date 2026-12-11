//export interface BikeWheel {}

import { BikeComponentBase, BikeFocus } from './bike-types';

/* @req P2 – model kolesa */

export interface BikeWheel extends BikeComponentBase {
  category: 'wheel';
  wheelSize: number;
  innerWidth: number;
  focus: BikeFocus;
  axleType: string;
  material: string;
}
