
import { Routes } from '@angular/router';

import { HomeComponent } from './features/home/pages/home/home';
import { Configurator } from './features/bike-configurator/pages/configurator/configurator';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'MyBike | Domov'
  },
  {
    path: 'configurator',
    component: Configurator,
    title: 'MyBike | Konfigurátor'
  },
  {
    path: '**',
    redirectTo: ''
  }
];
