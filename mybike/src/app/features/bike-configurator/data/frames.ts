
import { BikeFrame } from '../models/bike-frame';

/* @req P2 – ukážkové dáta rámov bicyklov */

export const BIKE_FRAMES: BikeFrame[] = [
  {
    id: 'mondraker-f-podium-r',
    name: 'Mondraker F-Podium R',
    brand: 'Mondraker',
    category: 'frame',
    frameCategory: 'mountain',
    frameType: 'full',
    material: 'carbon',
    wheelSize: 29,
    availableSizes: ['S', 'M', 'L', 'XL'],
    focus: 'XC',
    compatibleForkIds: [
      'rockshox-sid-120',
      'rockshox-sid-sl-100',
      'fox-34-120',
      'fox-32-100'
    ],
    seatpostDiameter: 31.6,
    defaultStemLength: 60,
    description: 'Celoodpružený XC rám.',
    price: 2500,
    imageUrl: 'assets/images/components/frames/f-podium.jpg'
  },
  {
    id: 'mondraker-podium',
    name: 'Mondraker Podium',
    brand: 'Mondraker',
    category: 'frame',
    frameCategory: 'mountain',
    frameType: 'hardtail',
    material: 'carbon',
    wheelSize: 29,
    availableSizes: ['S', 'M', 'L', 'XL'],
    focus: 'XC',
    compatibleForkIds: [
      'rockshox-sid-sl-100',
      'fox-32-100'
    ],
    seatpostDiameter: 31.6,
    defaultStemLength: 60,
    description: 'Karbonový XC hardtail rám.',
    price: 1800,
    imageUrl: 'assets/images/components/frames/podium.jpg'
  },
  {
    id: 'gravel-frame-01',
    name: 'Gravel Frame 01',
    brand: 'Other',
    category: 'frame',
    frameCategory: 'gravel',
    frameType: 'gravel',
    material: 'carbon',
    wheelSize: 28,
    availableSizes: ['S', 'M', 'L', 'XL'],
    focus: 'Gravel',
    compatibleForkIds: [],
    seatpostDiameter: 27.2,
    defaultStemLength: 90,
    description: 'Ukážkový gravel rám. Model bude doplnený.',
    price: 1500,
    imageUrl: 'assets/images/components/frames/gravel.jpg'
  }
];
