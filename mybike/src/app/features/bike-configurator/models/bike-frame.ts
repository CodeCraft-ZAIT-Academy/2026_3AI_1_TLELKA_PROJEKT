//export interface BikeFrame {}



import {
  BikeComponentBase,
  BikeFrameCategory,
  BikeFrameType,
  FrameMaterial,
  BikeFocus
} from './bike-types';

/* @req P2 – model rámu s rôznymi typmi vlastností */

export interface BikeFrame extends BikeComponentBase {
  category: 'frame';
  frameCategory: BikeFrameCategory;
  frameType: BikeFrameType;
  material: FrameMaterial;
  wheelSize: number;
  availableSizes: string[];
  focus: BikeFocus;
  compatibleForkIds: string[];
  seatpostDiameter: number;
  defaultStemLength: number;
}
