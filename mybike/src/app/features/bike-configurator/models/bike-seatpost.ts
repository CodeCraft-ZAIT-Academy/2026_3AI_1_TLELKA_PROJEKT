//export interface BikeSeatpost {}

import {
  BikeComponentBase,
  SeatpostType
} from './bike-types';

/* @req P2 – model sedlovky */

export interface BikeSeatpost extends BikeComponentBase {
  category: 'seatpost';
  seatpostType: SeatpostType;
  diameter: number;
  travel: number;
  material: string;
}
