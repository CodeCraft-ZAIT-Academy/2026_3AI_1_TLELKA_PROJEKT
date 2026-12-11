//export interface BikeTire {}

import { BikeComponentBase, BikeFocus } from './bike-types';

/* @req P2 – model plášťa */

export interface BikeTire extends BikeComponentBase {
  category: 'tire';
  width: number;
  focus: BikeFocus;
  compound: string;
  sidewallProtection: string;
  tubelessReady: boolean;
}
