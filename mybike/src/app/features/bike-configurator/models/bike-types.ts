//export interface BikeTypes {}

/* @req P2 – vlastné typy pre kategórie a zameranie bicyklov */

export type BikeFrameCategory = 'mountain' | 'gravel';

export type BikeFrameType = 'full' | 'hardtail' | 'gravel';

export type BikeFocus =
  | 'XC'
  | 'DC'
  | 'Trail'
  | 'Enduro'
  | 'DH'
  | 'Gravel';

export type BikeComponentCategory =
  | 'frame'
  | 'fork'
  | 'wheel'
  | 'tire'
  | 'brake'
  | 'rotor'
  | 'drivetrain'
  | 'crank'
  | 'handlebar'
  | 'stem'
  | 'seatpost';

export type BikeBrand =
  | 'Mondraker'
  | 'RockShox'
  | 'FOX'
  | 'Mavic'
  | 'DT Swiss'
  | 'Maxxis'
  | 'Schwalbe'
  | 'SRAM'
  | 'Shimano'
  | 'Galfer'
  | 'Other';

export type FrameMaterial = 'carbon' | 'aluminium';

export type SeatpostType = 'aluminium' | 'carbon' | 'dropper';

export type CrankType = 'round' | 'oval';

/* @req P2 – spoločný typ pre komponenty bicykla */

export interface BikeComponentBase {
  id: string;
  name: string;
  brand: BikeBrand;
  category: BikeComponentCategory;
  description: string;
  price: number;
  imageUrl: string;
}
