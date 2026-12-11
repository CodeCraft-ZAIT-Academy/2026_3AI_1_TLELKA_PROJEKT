
import { BikeFork } from '../models/bike-fork';

/* @req P2 – ukážkové dáta vidlíc a ich kompatibility */

export const BIKE_FORKS: BikeFork[] = [
  {
    id: 'rockshox-sid-120',
    name: 'RockShox SID 120 mm',
    brand: 'RockShox',
    category: 'fork',
    suspensionTravel: 120,
    focus: 'DC',
    wheelSize: 29,
    compatibleFrameIds: ['mondraker-f-podium-r'],
    axleType: '15x110 mm Boost',
    steererType: 'Tapered',
    description: 'Vidlica so zdvihom 120 mm.',
    price: 1000,
    imageUrl: 'assets/images/components/forks/sid-120.jpg'
  },
  {
    id: 'rockshox-sid-sl-100',
    name: 'RockShox SID SL 100 mm',
    brand: 'RockShox',
    category: 'fork',
    suspensionTravel: 100,
    focus: 'XC',
    wheelSize: 29,
    compatibleFrameIds: [
      'mondraker-f-podium-r',
      'mondraker-podium'
    ],
    axleType: '15x110 mm Boost',
    steererType: 'Tapered',
    description: 'Ľahká XC vidlica so zdvihom 100 mm.',
    price: 850,
    imageUrl: 'assets/images/components/forks/sid-sl-100.jpg'
  },
  {
    id: 'fox-34-120',
    name: 'FOX 34 120 mm',
    brand: 'FOX',
    category: 'fork',
    suspensionTravel: 120,
    focus: 'DC',
    wheelSize: 29,
    compatibleFrameIds: ['mondraker-f-podium-r'],
    axleType: '15x110 mm Boost',
    steererType: 'Tapered',
    description: 'Vidlica FOX so zdvihom 120 mm.',
    price: 950,
    imageUrl: 'assets/images/components/forks/fox-34-120.jpg'
  },
  {
    id: 'fox-32-100',
    name: 'FOX 32 100 mm',
    brand: 'FOX',
    category: 'fork',
    suspensionTravel: 100,
    focus: 'XC',
    wheelSize: 29,
    compatibleFrameIds: [
      'mondraker-f-podium-r',
      'mondraker-podium'
    ],
    axleType: '15x110 mm Boost',
    steererType: 'Tapered',
    description: 'Ľahká XC vidlica so zdvihom 100 mm.',
    price: 800,
    imageUrl: 'assets/images/components/forks/fox-32-100.jpg'
  }
];
